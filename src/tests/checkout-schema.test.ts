import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { checkoutSchema } from "@/lib/validators/checkout";

const pad = (value: number) => String(value).padStart(2, "0");

// a date and time field filled in the way the form does, some minutes from now
function at(minutes: number) {
  const moment = new Date(Date.now() + minutes * 60_000);
  return {
    date: `${moment.getFullYear()}-${pad(moment.getMonth() + 1)}-${pad(moment.getDate())}`,
    time: `${pad(moment.getHours())}:${pad(moment.getMinutes())}`,
  };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-20T10:00:00Z"));
});
afterEach(() => vi.useRealTimers());

const pickup = () => ({ mode: "pickup" as const, ...at(60), phone: "+8801712345678" });

describe("checkoutSchema", () => {
  it("accepts a pickup order an hour from now", () => {
    expect(checkoutSchema.safeParse(pickup()).success).toBe(true);
  });

  it("needs a delivery address for delivery but not for pickup", () => {
    expect(checkoutSchema.safeParse({ ...pickup(), mode: "delivery" }).success).toBe(false);
    expect(checkoutSchema.safeParse({ ...pickup(), mode: "delivery", address: "House 4, Road 2, Gulshan" }).success).toBe(true);
  });

  it("refuses a time less than 20 minutes away", () => {
    const result = checkoutSchema.safeParse({ ...pickup(), ...at(10) });

    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.issues[0].path).toEqual(["time"]);
  });

  it("accepts a time a little later", () => {
    expect(checkoutSchema.safeParse({ ...pickup(), ...at(30) }).success).toBe(true);
  });

  it("refuses a phone number that is not one", () => {
    expect(checkoutSchema.safeParse({ ...pickup(), phone: "call me" }).success).toBe(false);
  });
});
