import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { shortDate } from "@/lib/chart";
import { formatPrice } from "@/lib/format";
import { formatMoney } from "@/lib/money";
import { truncate } from "@/lib/seo";
import { timeAgo } from "@/lib/time-ago";

describe("money", () => {
  it("shows dollars with two decimals", () => {
    expect(formatPrice(9.5)).toBe("$9.50");
    expect(formatMoney(1299.99, "USD")).toBe("$1,299.99");
  });
});

describe("chart dates", () => {
  it("shows a calendar day as it is, whatever the time zone of the browser", () => {
    expect(shortDate("2026-12-28")).toBe("Dec 28");
  });
});

describe("truncate", () => {
  it("leaves a short text alone and collapses the spaces", () => {
    expect(truncate("Tomato,   mozzarella\nand basil.")).toBe("Tomato, mozzarella and basil.");
  });

  it("cuts a long text and marks the cut", () => {
    const result = truncate("word ".repeat(100), 50);

    expect(result.length).toBeLessThanOrEqual(50);
    expect(result.endsWith("…")).toBe(true);
  });
});

describe("timeAgo", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-20T10:00:00Z"));
  });
  afterEach(() => vi.useRealTimers());

  const ago = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();

  it("says how long ago in plain words", () => {
    expect(timeAgo(ago(0))).toBe("just now");
    expect(timeAgo(ago(5))).toBe("5 minutes ago");
    expect(timeAgo(ago(120))).toBe("2 hours ago");
    expect(timeAgo(ago(60 * 24))).toBe("yesterday");
    expect(timeAgo(ago(60 * 24 * 3))).toBe("3 days ago");
  });
});
