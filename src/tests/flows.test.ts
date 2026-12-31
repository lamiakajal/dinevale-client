import { describe, expect, it } from "vitest";
import { nextStatuses } from "@/lib/order-flow";
import { nextReservationStatuses } from "@/lib/reservation-flow";

// these mirror the server, so the buttons on the page match what the server will accept
describe("order buttons", () => {
  it("offers accept and reject for a new order", () => {
    expect(nextStatuses("pending", "delivery")).toEqual(["accepted", "rejected"]);
  });

  it("goes out for delivery or straight to delivered for pickup", () => {
    expect(nextStatuses("preparing", "delivery")).toEqual(["out_for_delivery"]);
    expect(nextStatuses("preparing", "pickup")).toEqual(["delivered"]);
  });

  it("offers nothing once an order is finished", () => {
    for (const status of ["delivered", "rejected", "cancelled"] as const) {
      expect(nextStatuses(status, "delivery")).toEqual([]);
    }
  });
});

describe("booking buttons", () => {
  it("offers confirm and decline for a request", () => {
    expect(nextReservationStatuses("pending")).toEqual(["confirmed", "declined"]);
  });

  it("offers seat, no-show and cancel for a confirmed booking", () => {
    expect(nextReservationStatuses("confirmed")).toEqual(["seated", "no_show", "cancelled"]);
  });

  it("offers nothing after the end", () => {
    for (const status of ["completed", "declined", "cancelled", "no_show"] as const) {
      expect(nextReservationStatuses(status)).toEqual([]);
    }
  });
});
