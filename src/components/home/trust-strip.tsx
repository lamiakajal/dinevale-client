import { CalendarCheck, ShoppingBag, Store, Truck } from "lucide-react";

const points = [
  { Icon: Store, title: "Local restaurants", text: "Neighborhood favorites in one place" },
  { Icon: Truck, title: "Delivery", text: "Hot food at your door" },
  { Icon: ShoppingBag, title: "Pickup", text: "Order ahead, skip the wait" },
  { Icon: CalendarCheck, title: "Dine-in", text: "Reserve a table in seconds" },
];

export function TrustStrip() {
  return (
    <section className="bg-ink text-white">
      <ul className="mx-auto grid max-w-7xl gap-5 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {points.map(({ Icon, title, text }) => (
          <li key={title} className="flex items-center gap-3">
            <Icon className="size-7 shrink-0 text-secondary" />
            <div>
              <p className="font-display text-base font-semibold">{title}</p>
              <p className="text-sm text-white/70">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
