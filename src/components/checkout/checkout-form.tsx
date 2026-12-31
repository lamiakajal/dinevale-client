"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FormField } from "@/components/auth/form-field";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiFetch } from "@/lib/api/client";
import { placeOrder } from "@/lib/api/orders";
import { getProfile } from "@/lib/api/profile";
import { cartStore, useCart } from "@/lib/cart-store";
import { DELIVERY_FEE } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { useMounted } from "@/lib/use-mounted";
import { checkoutSchema, type CheckoutValues } from "@/lib/validators/checkout";
import { cn } from "@/lib/utils";

const textareaClass =
  "min-h-24 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

function localDateTime(date: Date) {
  const pad = (value: number) => String(value).padStart(2, "0");
  return {
    date: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
    time: `${pad(date.getHours())}:${pad(date.getMinutes())}`,
  };
}

export function CheckoutForm() {
  const router = useRouter();
  const mounted = useMounted();
  const { lines, subtotal } = useCart();

  const restaurantSlug = lines[0]?.restaurantSlug;
  const restaurant = useQuery({
    queryKey: ["restaurant", restaurantSlug],
    queryFn: () =>
      apiFetch<{ restaurant: { serviceModes: string[] } }>(`/api/restaurants/${restaurantSlug}`, { cache: "no-store" }),
    enabled: Boolean(restaurantSlug),
  });

  const modes = (restaurant.data?.restaurant.serviceModes ?? ["delivery", "pickup"]).filter(
    (mode): mode is "delivery" | "pickup" => mode === "delivery" || mode === "pickup",
  );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { mode: "delivery" },
  });

  const chosenMode = watch("mode");
  const mode = modes.includes(chosenMode) ? chosenMode : (modes[0] ?? "pickup");
  const deliveryFee = mode === "delivery" ? DELIVERY_FEE : 0;

  const order = useMutation({
    mutationFn: placeOrder,
    onSuccess: ({ order: placed }) => {
      cartStore.clear();
      toast.success("Your order has been placed");
      router.push(`/orders/${placed.id}?placed=1`);
    },
    onError: (error) => toast.error(error.message),
  });

  // the saved phone and address fill the form once, the customer can still change them
  const profile = useQuery({ queryKey: ["profile"], queryFn: getProfile });
  const [prefilled, setPrefilled] = useState(false);
  useEffect(() => {
    if (prefilled || !profile.data) return;
    if (profile.data.phone) setValue("phone", profile.data.phone);
    if (profile.data.savedAddress) setValue("address", profile.data.savedAddress);
    setPrefilled(true);
  }, [prefilled, profile.data, setValue]);

  if (!mounted) {
    return <div aria-busy="true" className="h-64 animate-pulse rounded-2xl bg-muted" />;
  }

  if (lines.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        text="Add something from the menu before you check out."
        actionLabel="Browse the menu"
        actionHref="/menu"
      />
    );
  }

  function onSubmit(values: CheckoutValues) {
    order.mutate({
      restaurantId: lines[0].restaurantId,
      items: lines.map((line) => ({
        itemId: line.itemId,
        variant: line.variant,
        addOns: line.addOns,
        quantity: line.quantity,
      })),
      mode,
      scheduledFor: new Date(`${values.date}T${values.time}`).toISOString(),
      address: mode === "delivery" ? values.address?.trim() : undefined,
      phone: values.phone,
      note: values.note?.trim() || undefined,
    });
  }

  function soonest() {
    const { date, time } = localDateTime(new Date(Date.now() + 45 * 60_000));
    setValue("date", date, { shouldValidate: true });
    setValue("time", time, { shouldValidate: true });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div className="space-y-6">
        <fieldset className="grid gap-3 sm:grid-cols-2">
          <legend className="mb-1.5 text-sm font-semibold">How would you like your order?</legend>
          {modes.map((item) => (
            <label
              key={item}
              className={cn(
                "cursor-pointer rounded-xl border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                mode === item ? "border-primary bg-muted" : "hover:bg-muted/60",
              )}
            >
              <input type="radio" value={item} className="sr-only" {...register("mode")} />
              <span className="block font-semibold capitalize">{item}</span>
              <span className="block text-sm text-muted-foreground">
                {item === "delivery" ? `Brought to your door, ${formatPrice(DELIVERY_FEE)} fee` : "Collect it at the restaurant"}
              </span>
            </label>
          ))}
        </fieldset>

        <div className="space-y-4 rounded-2xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">{mode === "delivery" ? "Delivery time" : "Pickup time"}</h2>
            <Button type="button" variant="secondary" size="sm" onClick={soonest}>
              As soon as possible
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Date" htmlFor="date" error={errors.date?.message}>
              <Input id="date" type="date" aria-invalid={!!errors.date} {...register("date")} />
            </FormField>
            <FormField label="Time" htmlFor="time" error={errors.time?.message}>
              <Input id="time" type="time" aria-invalid={!!errors.time} {...register("time")} />
            </FormField>
          </div>

          {mode === "delivery" && (
            <FormField label="Delivery address" htmlFor="address" error={errors.address?.message}>
              <Input id="address" autoComplete="street-address" placeholder="House, road, area, city" aria-invalid={!!errors.address} {...register("address")} />
            </FormField>
          )}

          <FormField label="Phone" htmlFor="phone" error={errors.phone?.message}>
            <Input id="phone" type="tel" autoComplete="tel" placeholder="So the restaurant can reach you" aria-invalid={!!errors.phone} {...register("phone")} />
          </FormField>

          <FormField label="Note for the restaurant (optional)" htmlFor="note" error={errors.note?.message}>
            <textarea id="note" className={textareaClass} placeholder="Allergies, no onions, ring the bell..." {...register("note")} />
          </FormField>
        </div>
      </div>

      <aside className="h-fit space-y-4 rounded-2xl border bg-card p-5 lg:sticky lg:top-24">
        <h2 className="text-2xl font-bold">Your order</h2>
        <p className="text-sm text-muted-foreground">
          From{" "}
          <Link href={`/restaurants/${lines[0].restaurantSlug}`} className="font-semibold text-foreground hover:underline">
            {lines[0].restaurantName}
          </Link>
        </p>

        <ul className="space-y-3">
          {lines.map((line) => (
            <li key={line.lineId} className="flex gap-3 text-sm">
              <div className="relative size-12 shrink-0 overflow-hidden rounded-lg">
                <Image src={line.image} alt="" fill unoptimized={line.image.startsWith("http")} sizes="48px" className="object-cover" />
              </div>
              <div className="flex-1">
                <p className="font-medium">
                  {line.quantity} x {line.name}
                </p>
                {(line.variant || line.addOns.length > 0) && (
                  <p className="text-muted-foreground">{[line.variant, ...line.addOns].filter(Boolean).join(" · ")}</p>
                )}
              </div>
              <p className="font-medium">{formatPrice(line.unitPrice * line.quantity)}</p>
            </li>
          ))}
        </ul>

        <dl className="space-y-2 border-t pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Delivery fee</dt>
            <dd>{formatPrice(deliveryFee)}</dd>
          </div>
          <div className="flex justify-between border-t pt-3 text-base font-bold">
            <dt>Total</dt>
            <dd className="font-display text-xl">{formatPrice(subtotal + deliveryFee)}</dd>
          </div>
        </dl>

        <p className="text-sm text-muted-foreground">
          You pay when your food arrives. Nothing is charged online.
        </p>

        <Button type="submit" size="lg" className="w-full" disabled={order.isPending}>
          {order.isPending ? "Placing your order..." : "Place order"}
        </Button>
      </aside>
    </form>
  );
}
