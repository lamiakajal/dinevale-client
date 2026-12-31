export type OrderStatus =
  | "pending"
  | "accepted"
  | "preparing"
  | "out_for_delivery"
  | "delivered"
  | "rejected"
  | "cancelled";

export type OrderLineDto = {
  itemId: string;
  name: string;
  image: string | null;
  variant: string | null;
  addOns: { name: string; price: number }[];
  unitPrice: number;
  quantity: number;
  lineTotal: number;
};

export type OrderDto = {
  id: string;
  restaurantId: string;
  items: OrderLineDto[];
  mode: "delivery" | "pickup";
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  scheduledFor: string;
  deliveryAddress: string | null;
  phone: string;
  note: string;
  status: OrderStatus;
  statusHistory: { status: OrderStatus; at: string; by: string }[];
  createdAt: string;
  restaurant?: { name: string; slug: string; area: string; city: string } | null;
};

export type PlaceOrderPayload = {
  restaurantId: string;
  items: { itemId: string; variant: string | null; addOns: string[]; quantity: number }[];
  mode: "delivery" | "pickup";
  scheduledFor: string;
  address?: string;
  phone: string;
  note?: string;
};
