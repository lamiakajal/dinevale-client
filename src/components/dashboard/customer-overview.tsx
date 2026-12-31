"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ClipboardList, Heart, ShoppingBag } from "lucide-react";
import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { ReservationStatusBadge } from "@/components/reservations/reservation-status-badge";
import { getMyOrders } from "@/lib/api/orders";
import { getMyReservations } from "@/lib/api/reservations";
import { formatPrice } from "@/lib/format";

const ACTIVE = ["pending", "accepted", "preparing", "out_for_delivery"];

const links = [
  { href: "/orders", title: "My orders", text: "Track your orders.", Icon: ClipboardList },
  { href: "/favorites", title: "Favourites", text: "Dishes and restaurants you saved.", Icon: Heart },
  { href: "/menu", title: "Browse the menu", text: "Find your next meal.", Icon: ShoppingBag },
];

export function CustomerOverview() {
  const orders = useQuery({ queryKey: ["orders", "", 1], queryFn: () => getMyOrders({}) });
  const reservations = useQuery({ queryKey: ["reservations", "", 1], queryFn: () => getMyReservations({}) });

  const active = (orders.data?.items ?? []).filter((order) => ACTIVE.includes(order.status));
  const upcoming = (reservations.data?.items ?? [])
    .filter((reservation) => ["pending", "confirmed"].includes(reservation.status) && new Date(reservation.startAt) > new Date())
    .sort((a, b) => new Date(a.startAt).getTime() - new Date(b.startAt).getTime());

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <section aria-labelledby="active-orders" className="space-y-3">
        <h2 id="active-orders" className="text-xl font-bold">
          Orders in progress
        </h2>
        {orders.isPending ? (
          <div aria-busy="true" className="h-20 animate-pulse rounded-2xl bg-muted" />
        ) : active.length === 0 ? (
          <p className="rounded-2xl border bg-card p-5 text-sm text-muted-foreground">No orders in progress right now.</p>
        ) : (
          <ul className="space-y-2">
            {active.map((order) => (
              <li key={order.id}>
                <Link href={`/orders/${order.id}`} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4 hover:shadow-md">
                  <span className="font-semibold">{order.restaurant?.name ?? "Restaurant"}</span>
                  <span className="flex items-center gap-3">
                    <span className="font-display font-bold">{formatPrice(order.total)}</span>
                    <OrderStatusBadge status={order.status} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="upcoming-bookings" className="space-y-3">
        <h2 id="upcoming-bookings" className="text-xl font-bold">
          Upcoming bookings
        </h2>
        {reservations.isPending ? (
          <div aria-busy="true" className="h-20 animate-pulse rounded-2xl bg-muted" />
        ) : upcoming.length === 0 ? (
          <p className="rounded-2xl border bg-card p-5 text-sm text-muted-foreground">
            No upcoming bookings. <Link href="/book-a-table" className="font-medium text-primary hover:underline">Find a table</Link>
          </p>
        ) : (
          <ul className="space-y-2">
            {upcoming.map((reservation) => (
              <li key={reservation.id}>
                <Link href={`/reservations/${reservation.id}`} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-4 hover:shadow-md">
                  <span>
                    <span className="block font-semibold">{reservation.restaurant?.name ?? "Restaurant"}</span>
                    <span className="text-sm text-muted-foreground">
                      {new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeStyle: "short", timeZone: reservation.timeZone }).format(new Date(reservation.startAt))}{" "}
                      · {reservation.partySize} guests
                    </span>
                  </span>
                  <ReservationStatusBadge status={reservation.status} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        {links.map(({ href, title, text, Icon }) => (
          <Link key={href} href={href} className="rounded-2xl border bg-card p-5 transition-shadow hover:shadow-md">
            <Icon className="mb-2 size-5 text-primary dark:text-secondary" />
            <h3 className="font-bold">{title}</h3>
            <p className="text-sm text-muted-foreground">{text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
