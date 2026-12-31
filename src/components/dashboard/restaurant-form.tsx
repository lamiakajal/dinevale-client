"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FormField } from "@/components/auth/form-field";
import { ImageUploader } from "@/components/dashboard/image-uploader";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getCuisines } from "@/lib/api/catalog";
import { getMyRestaurant, saveRestaurant } from "@/lib/api/vendor";
import { restaurantFormSchema, type RestaurantFormValues } from "@/lib/validators/vendor";
import type { RestaurantDto } from "@/types/vendor";

const textareaClass =
  "min-h-28 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

const modes = [
  { value: "delivery", label: "Delivery" },
  { value: "pickup", label: "Pickup" },
  { value: "dine-in", label: "Dine-in (table booking)" },
];

export function RestaurantForm() {
  const restaurant = useQuery({ queryKey: ["vendor-restaurant"], queryFn: getMyRestaurant });
  const cuisines = useQuery({ queryKey: ["cuisines"], queryFn: getCuisines });

  if (restaurant.isPending || cuisines.isPending) {
    return <div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-muted" />;
  }
  if (restaurant.isError || cuisines.isError) {
    const message = (restaurant.error ?? cuisines.error)?.message ?? "Could not load the form";
    return <ErrorState message={message} retryHref="/dashboard/vendor/restaurant" />;
  }

  return <Fields existing={restaurant.data} cuisines={cuisines.data} />;
}

function Fields({ existing, cuisines }: { existing: RestaurantDto | null; cuisines: { id: string; name: string }[] }) {
  const queryClient = useQueryClient();
  const [logo, setLogo] = useState<string[]>(existing?.logo ? [existing.logo] : []);
  const [cover, setCover] = useState<string[]>(existing?.cover ? [existing.cover] : []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RestaurantFormValues>({
    resolver: zodResolver(restaurantFormSchema),
    defaultValues: {
      name: existing?.name ?? "",
      description: existing?.description ?? "",
      cuisineIds: existing?.cuisineIds ?? [],
      area: existing?.area ?? "",
      city: existing?.city ?? "",
      serviceModes: (existing?.serviceModes as RestaurantFormValues["serviceModes"]) ?? ["delivery", "pickup"],
    },
  });

  const save = useMutation({
    mutationFn: (values: RestaurantFormValues) =>
      saveRestaurant(
        { ...values, description: values.description?.trim() ?? "", logo: logo[0] ?? null, cover: cover[0] ?? null },
        Boolean(existing),
      ),
    onSuccess: () => {
      toast.success(existing ? "Restaurant updated" : "Your restaurant is ready, you can add dishes now");
      queryClient.invalidateQueries({ queryKey: ["vendor-restaurant"] });
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <form onSubmit={handleSubmit((values) => save.mutate(values))} noValidate className="mx-auto max-w-3xl space-y-6">
      {!existing && (
        <p className="rounded-2xl border bg-card p-4 text-sm text-muted-foreground">
          Set up your restaurant profile first. After that you can add dishes for the admin to review.
        </p>
      )}

      <div className="space-y-4 rounded-2xl border bg-card p-5">
        <FormField label="Restaurant name" htmlFor="name" error={errors.name?.message}>
          <Input id="name" aria-invalid={!!errors.name} {...register("name")} />
        </FormField>
        <FormField label="About the restaurant (optional)" htmlFor="description" error={errors.description?.message}>
          <textarea id="description" className={textareaClass} {...register("description")} />
        </FormField>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Area" htmlFor="area" error={errors.area?.message}>
            <Input id="area" placeholder="For example Gulshan" aria-invalid={!!errors.area} {...register("area")} />
          </FormField>
          <FormField label="City" htmlFor="city" error={errors.city?.message}>
            <Input id="city" placeholder="For example Dhaka" aria-invalid={!!errors.city} {...register("city")} />
          </FormField>
        </div>
      </div>

      <fieldset className="space-y-3 rounded-2xl border bg-card p-5">
        <legend className="px-1 text-sm font-semibold">Cuisines (up to five)</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {cuisines.map((cuisine) => (
            <label key={cuisine.id} className="flex items-center gap-2 text-sm">
              <input type="checkbox" value={cuisine.id} className="size-4 accent-primary" {...register("cuisineIds")} />
              {cuisine.name}
            </label>
          ))}
        </div>
        {errors.cuisineIds && (
          <p role="alert" className="text-sm text-destructive">
            {errors.cuisineIds.message}
          </p>
        )}
      </fieldset>

      <fieldset className="space-y-3 rounded-2xl border bg-card p-5">
        <legend className="px-1 text-sm font-semibold">What do you offer?</legend>
        <div className="flex flex-wrap gap-6">
          {modes.map((mode) => (
            <label key={mode.value} className="flex items-center gap-2 text-sm">
              <input type="checkbox" value={mode.value} className="size-4 accent-primary" {...register("serviceModes")} />
              {mode.label}
            </label>
          ))}
        </div>
        {errors.serviceModes && (
          <p role="alert" className="text-sm text-destructive">
            {errors.serviceModes.message}
          </p>
        )}
      </fieldset>

      <div className="grid gap-6 rounded-2xl border bg-card p-5 sm:grid-cols-2">
        <ImageUploader label="Logo (optional)" value={logo} onChange={setLogo} />
        <ImageUploader label="Cover photo (optional)" value={cover} onChange={setCover} />
      </div>

      <Button type="submit" size="lg" disabled={save.isPending}>
        {save.isPending ? "Saving..." : existing ? "Save changes" : "Create my restaurant"}
      </Button>
    </form>
  );
}
