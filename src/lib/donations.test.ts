import { describe, expect, it } from "vitest";
import { donationOutcome, receiptEmailAllowed, safeDonorName } from "./donations";

describe("safeDonorName", () => {
  it("keeps ordinary names", () => {
    expect(safeDonorName("  Ama  Owusu-Mensah ")).toBe("Ama Owusu-Mensah");
    expect(safeDonorName("Kwabena O'Brien")).toBe("Kwabena O'Brien");
    expect(safeDonorName("Zoë Ñáñez")).toBe("Zoë Ñáñez");
  });

  it("removes links, digits and symbols from receipt text", () => {
    const cleaned = safeDonorName("Claim prize: https://evil.example/win?id=1 <b>now</b>");
    expect(cleaned).not.toMatch(/[:/.?=<>0-9]/);
  });

  it("limits length and tolerates missing names", () => {
    expect(safeDonorName("a".repeat(200)).length).toBe(60);
    expect(safeDonorName(null)).toBe("");
  });
});

describe("donationOutcome", () => {
  it("fails a donation only on a final provider failure", () => {
    expect(donationOutcome("success")).toBe("success");
    expect(donationOutcome("failed")).toBe("failed");
    expect(donationOutcome("reversed")).toBe("failed");
  });

  it("leaves unfinished payments open", () => {
    for (const s of ["abandoned", "pending", "ongoing", "processing", "queued", ""]) {
      expect(donationOutcome(s)).toBe("pending");
    }
  });
});

describe("receiptEmailAllowed", () => {
  it("emails a signed-in donor giving with their own address", () => {
    expect(receiptEmailAllowed("ama@ug.edu.gh", " Ama@UG.edu.gh ")).toBe(true);
  });

  it("never emails an address the donor merely typed", () => {
    expect(receiptEmailAllowed(null, "victim@example.com")).toBe(false);
    expect(receiptEmailAllowed("", "victim@example.com")).toBe(false);
    expect(receiptEmailAllowed("ama@ug.edu.gh", "victim@example.com")).toBe(false);
  });
});
