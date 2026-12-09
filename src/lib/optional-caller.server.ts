import { getRequest } from "@tanstack/react-start/server";
import { createClient } from "@supabase/supabase-js";

/**
 * Identify the caller of a server function that is also open to signed-out
 * visitors. Returns null when nobody is signed in; reads only the verified
 * session, never account records.
 */
export async function getOptionalCaller(): Promise<{ userId: string; email: string } | null> {
  try {
    const header = getRequest()?.headers.get("authorization") ?? "";
    if (!header.startsWith("Bearer ")) return null;
    const token = header.slice(7).trim();
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!token || !url || !key) return null;
    const client = createClient(url, key, {
      auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await client.auth.getClaims(token);
    const claims = data?.claims as Record<string, unknown> | undefined;
    if (error || !claims || typeof claims["sub"] !== "string") return null;
    const email = typeof claims["email"] === "string" ? claims["email"].trim().toLowerCase() : "";
    if (!email) return null;
    return { userId: claims["sub"], email };
  } catch {
    return null;
  }
}
