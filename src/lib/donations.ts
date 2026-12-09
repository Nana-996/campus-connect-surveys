// Client-safe donation constants and helpers.

export type DonationFrequency = "one_time" | "monthly";

export const DONATION_PRESETS_GHS = [5, 25, 50, 250] as const;

export const MIN_DONATION_GHS = 1;
export const MAX_DONATION_GHS = 100000;

export const PRESET_BLURBS: Record<number, string> = {
  5: "Covers verification for a handful of new student accounts.",
  25: "Keeps a departmental survey live for a full week.",
  50: "Funds response incentives for 50 verified students.",
  250: "Sponsors an entire faculty research cycle.",
};

export function formatGhs(amount: number): string {
  return `GHS ${amount.toLocaleString("en-GH", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function isValidDonationAmount(amount: number): boolean {
  return Number.isFinite(amount) && amount >= MIN_DONATION_GHS && amount <= MAX_DONATION_GHS;
}

/**
 * Donor names are typed by whoever starts a donation and appear in the receipt
 * email, so keep only name characters: no links, digits or symbols.
 */
export function safeDonorName(name: string | null | undefined): string {
  return (name ?? "")
    .normalize("NFKC")
    .replace(/[^\p{L}\p{M}' -]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60)
    .trim();
}

/**
 * Only the payment provider's final answer may close a donation. Anything that
 * is not a final failure stays open, so a stranger who knows the reference
 * cannot mark someone else's unfinished donation as failed.
 */
export function donationOutcome(providerStatus: string): "success" | "failed" | "pending" {
  if (providerStatus === "success") return "success";
  if (providerStatus === "failed" || providerStatus === "reversed") return "failed";
  return "pending";
}

/**
 * A receipt is emailed only to the signed-in donor's own account address.
 * Anyone else sees the receipt on screen, so a donation can never be used to
 * send a message to an address the donor merely typed.
 */
export function receiptEmailAllowed(accountEmail: string | null | undefined, donorEmail: string): boolean {
  const account = (accountEmail ?? "").trim().toLowerCase();
  return account !== "" && account === donorEmail.trim().toLowerCase();
}
