import { beforeEach, describe, expect, it } from "vitest";
import { cartStore } from "@/lib/cart-store";

const pizza = {
  itemId: "dish-1",
  name: "Margherita Pizza",
  image: "/images/menu/item-margherita-pizza.jpg",
  restaurantId: "restaurant-1",
  restaurantName: "Slice Co",
  restaurantSlug: "slice-co",
  variant: "Medium",
  addOns: ["Extra cheese"],
  unitPrice: 13.5,
  quantity: 1,
};

const lines = () => cartStore.getSnapshot().lines;

beforeEach(() => cartStore.clear());

describe("cart", () => {
  it("adds a dish", () => {
    expect(cartStore.add(pizza)).toBe("added");
    expect(lines()).toHaveLength(1);
    expect(lines()[0].name).toBe("Margherita Pizza");
  });

  it("merges the same dish with the same options into one line", () => {
    cartStore.add(pizza);
    cartStore.add(pizza);

    expect(lines()).toHaveLength(1);
    expect(lines()[0].quantity).toBe(2);
  });

  it("keeps different sizes as different lines", () => {
    cartStore.add(pizza);
    cartStore.add({ ...pizza, variant: "Large", unitPrice: 16.5 });

    expect(lines()).toHaveLength(2);
  });

  it("treats add-ons chosen in another order as the same line", () => {
    cartStore.add({ ...pizza, addOns: ["Olives", "Extra cheese"] });
    cartStore.add({ ...pizza, addOns: ["Extra cheese", "Olives"] });

    expect(lines()).toHaveLength(1);
    expect(lines()[0].quantity).toBe(2);
  });

  it("holds food from one restaurant at a time", () => {
    cartStore.add(pizza);
    const result = cartStore.add({ ...pizza, itemId: "dish-9", restaurantId: "restaurant-2", restaurantName: "Taco Lane" });

    expect(result).toBe("other-restaurant");
    expect(lines()).toHaveLength(1);
    expect(lines()[0].restaurantId).toBe("restaurant-1");
  });

  it("starts a new cart when the customer agrees to replace it", () => {
    cartStore.add(pizza);
    cartStore.replaceWith({ ...pizza, itemId: "dish-9", restaurantId: "restaurant-2", restaurantName: "Taco Lane" });

    expect(lines()).toHaveLength(1);
    expect(lines()[0].restaurantId).toBe("restaurant-2");
  });

  it("never goes above 20 or below 1 of a dish", () => {
    cartStore.add({ ...pizza, quantity: 15 });
    cartStore.add({ ...pizza, quantity: 15 });
    expect(lines()[0].quantity).toBe(20);

    cartStore.setQuantity(lines()[0].lineId, 0);
    expect(lines()[0].quantity).toBe(1);

    cartStore.setQuantity(lines()[0].lineId, 99);
    expect(lines()[0].quantity).toBe(20);
  });

  it("removes a line and empties the cart", () => {
    cartStore.add(pizza);
    cartStore.add({ ...pizza, variant: "Large" });

    cartStore.remove(lines()[0].lineId);
    expect(lines()).toHaveLength(1);

    cartStore.clear();
    expect(lines()).toHaveLength(0);
  });
});
