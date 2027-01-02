import { describe, expect, it } from "vitest";
import { isLive, trackerSteps } from "@/components/orders/order-tracker";

describe("order tracker", () => {
  it("has no road step for pickup", () => {
    expect(trackerSteps("pickup").map((step) => step.label)).not.toContain("On the way");
    expect(trackerSteps("delivery")).toHaveLength(5);
  });

  it("stops asking once the order is finished", () => {
    expect(isLive("preparing")).toBe(true);
    expect(isLive("delivered")).toBe(false);
  });
});
