import { describe, expect, it } from "vitest";
import { deliveredAt, paymentLabel, receiptNumber } from "@/lib/receipt";

describe("order receipt", () => {
  it("makes a short number from the order id", () => {
    expect(receiptNumber("65f0c1a2b3c4d5e6f7a8b9c0")).toBe("DV-F7A8B9C0");
  });

  it("names the cash payment by how the order was received", () => {
    expect(paymentLabel("delivery")).toBe("Cash on Delivery");
    expect(paymentLabel("pickup")).toBe("Cash on Pickup");
  });

  it("finds when the order was delivered", () => {
    expect(deliveredAt({ statusHistory: [{ status: "delivered", at: "2027-01-01T10:00:00Z", by: "vendor" }] })).toBe("2027-01-01T10:00:00Z");
    expect(deliveredAt({ statusHistory: [] })).toBeNull();
  });
});
