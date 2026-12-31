import { describe, expect, it } from "vitest";
import { menuQuery, pickMenuParams } from "@/lib/menu-query";
import { pickRestaurantParams, restaurantQuery } from "@/lib/restaurant-query";

describe("menu filters in the address bar", () => {
  it("keeps only the filters the API understands, one value each", () => {
    expect(pickMenuParams({ search: ["pizza", "extra"], category: "burgers", junk: "1", sort: "" })).toEqual({
      search: "pizza",
      category: "burgers",
    });
  });

  it("builds the address of a page and leaves out page one", () => {
    expect(menuQuery({ search: "pizza", page: "3" }, 2)).toBe("search=pizza&page=2");
    expect(menuQuery({ search: "pizza" }, 1)).toBe("search=pizza");
    expect(menuQuery({}, 1)).toBe("");
  });
});

describe("restaurant filters in the address bar", () => {
  it("keeps only known filters", () => {
    expect(pickRestaurantParams({ cuisine: "italian", mode: ["dine-in", "pickup"], other: "x" })).toEqual({
      cuisine: "italian",
      mode: "dine-in",
    });
  });

  it("builds the address of a page", () => {
    expect(restaurantQuery({ cuisine: "italian" }, 3)).toBe("cuisine=italian&page=3");
    expect(restaurantQuery({ cuisine: "italian" }, 1)).toBe("cuisine=italian");
  });
});
