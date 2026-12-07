import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const inputSchema = z.object({
  email: z.string().email(),
  redirectTo: z.string().url(),
});

type ResetOutcome = "reset_sent" | "confirmation_sent" | "unknown";

// Origins the reset/confirmation links may point at. Anything else is a
// phishing vector, so we fall back to the canonical site instead of trusting
// caller-supplied URLs.
const CANONICAL_SITE = "https://campus-verify.live";

function safeRedirect(candidate: string): string {
  const allowed = new Set(
    [
      CANONICAL_SITE,
      "https://www.campus-verify.live",
      "https://campus-verify.lovable.app",
      process.env["SITE_URL"],
      process.env["VITE_SITE_URL"],
    ]
      .filter(Boolean)
      .map((u) => {
        try {
          return new URL(u as string).origin;
        } catch {
          return null;
        }
      })
      .filter(Boolean) as string[],
  );

  try {
    const url = new URL(candidate);
    const isLocal =
      url.hostname === "localhost" ||
      url.hostname === "127.0.0.1" ||
      url.hostname === "id-preview--bc41c2aa-4afc-4550-88d8-5e7a50b88b51.lovable.app" ||
      url.hostname === "bc41c2aa-4afc-4550-88d8-5e7a50b88b51.lovableproject.com";
    if (allowed.has(url.origin) || isLocal) {
      return `${url.origin}${url.pathname}`;
    }
    // Keep the intended path, but force it back onto our own domain.
    return `${CANONICAL_SITE}${url.pathname}`;
  } catch {
    return `${CANONICAL_SITE}/reset-password`;
  }
}

/**
 * Password-reset entry point.
 *
 * Supabase silently ignores password-reset requests for accounts whose email
 * was never confirmed, which left those users stuck: reset mails never arrived
 * and sign-in failed with "Email not confirmed". This function detects that
 * case and sends the confirmation email instead, so the user always gets
 * something actionable in their inbox.
 *
 * Never reveals whether an account exists (outcome "unknown" is generic).
 */
export const requestPasswordReset = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => inputSchema.parse(data))
  .handler(async ({ data }): Promise<{ outcome: ResetOutcome }> => {
    const email = data.email.trim().toLowerCase();
    const redirectTo = safeRedirect(data.redirectTo);
    const url = process.env["SUPABASE_URL"];
    const anonKey = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !anonKey) return { outcome: "unknown" };

    const post = async (path: string, redirect: string, body: unknown) =>
      fetch(`${url}/auth/v1/${path}?redirect_to=${encodeURIComponent(redirect)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
        },
        body: JSON.stringify(body),
      });

    // No account lookup: send both. The auth service ignores a recovery
    // request for an unconfirmed address and a confirmation resend for a
    // confirmed one, so exactly one useful email goes out.
    await post("recover", redirectTo, { email, gotrue_meta_security: {} });
    const authUrl = redirectTo.replace(/\/reset-password.*$/, "/auth");
    await post("resend", authUrl, { type: "signup", email });

    // Always return the same generic outcome so account status is never revealed.
    return { outcome: "unknown" };
  });

