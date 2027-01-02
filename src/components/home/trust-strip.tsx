import { CalendarCheck, ShoppingBag, Store, Truck } from "lucide-react";

const points = [
  { Icon: Store, title: "Local restaurants", text: "Neighborhood favorites in one place" },
  { Icon: Truck, title: "Delivery", text: "Hot food at your door" },
  { Icon: ShoppingBag, title: "Pickup", text: "Order ahead, skip the wait" },
  { Icon: CalendarCheck, title: "Dine-in", text: "Reserve a table in seconds" },
];

export function TrustStrip() {
  return (
    <section aria-label="What DineVale offers" className="border-b bg-card">
      <ul className="mx-auto grid max-w-7xl gap-5 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {points.map(({ Icon, title, text }, i) => (
          <li key={title} className="flex items-center gap-3">
            <span className="loop-float grid size-11 shrink-0 place-items-center rounded-full bg-muted" style={{ animationDelay: `${i * 0.5}s` }}>
              <Icon className="size-5 text-secondary" aria-hidden />
            </span>
            <div>
              <p className="font-display text-base font-semibold">{title}</p>
              <p className="text-sm text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
