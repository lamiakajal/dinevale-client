export type ChatTurn = { role: "user" | "assistant"; text: string };

export type AssistantDish = {
  id: string;
  name: string;
  price: number;
  image: string | null;
  rating: number;
  reviewCount: number;
  restaurantName: string;
};

export type AssistantRestaurant = {
  slug: string;
  name: string;
  image: string | null;
  area: string;
  rating: number;
  reviewCount: number;
};

export type AssistantAnswer = {
  reply: string;
  dishes: AssistantDish[];
  restaurants: AssistantRestaurant[];
  suggestions: string[];
  availability: { restaurantSlug: string; date: string; partySize: number; times: string[]; time: string | null } | null;
  cart: {
    restaurantId: string;
    restaurantSlug: string;
    restaurantName: string;
    lines: { itemId: string; name: string; image: string | null; unitPrice: number; quantity: number }[];
  } | null;
};
