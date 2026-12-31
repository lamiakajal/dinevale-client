"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2 } from "lucide-react";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import { FormField } from "@/components/auth/form-field";
import { ImageUploader } from "@/components/dashboard/image-uploader";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { getCategories, getCuisines } from "@/lib/api/catalog";
import { createMenuItem, getMyRestaurant, updateMenuItem } from "@/lib/api/vendor";
import { DIETARY_OPTIONS } from "@/lib/menu-query";
import { menuItemFormSchema, type MenuItemFormValues } from "@/lib/validators/vendor";
import type { MenuItemPayload, VendorMenuItemDto } from "@/types/vendor";

const textareaClass =
  "min-h-28 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function MenuItemForm({ item }: { item?: VendorMenuItemDto }) {
  const restaurant = useQuery({ queryKey: ["vendor-restaurant"], queryFn: getMyRestaurant });
  const categories = useQuery({ queryKey: ["categories"], queryFn: getCategories });
  const cuisines = useQuery({ queryKey: ["cuisines"], queryFn: getCuisines });

  if (restaurant.isPending || categories.isPending || cuisines.isPending) {
    return <div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-muted" />;
  }
  if (restaurant.isError || categories.isError || cuisines.isError) {
    const message = (restaurant.error ?? categories.error ?? cuisines.error)?.message ?? "Could not load the form";
    return <ErrorState message={message} retryHref="/dashboard/vendor/menu/new" />;
  }
  if (!restaurant.data) {
    return (
      <EmptyState
        title="Create your restaurant first"
        text="Dishes belong to a restaurant, so set up your restaurant profile before adding the menu."
        actionLabel="Set up my restaurant"
        actionHref="/dashboard/vendor/restaurant"
      />
    );
  }

  return <Fields categories={categories.data} cuisines={cuisines.data} item={item} />;
}

type Option = { id: string; name: string };

function Fields({ categories, cuisines, item }: { categories: Option[]; cuisines: Option[]; item?: VendorMenuItemDto }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [images, setImages] = useState<string[]>(item?.images ?? []);
  const [imagesError, setImagesError] = useState("");

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<MenuItemFormValues>({
    resolver: zodResolver(menuItemFormSchema),
    defaultValues: {
      itemName: item?.itemName ?? "",
      categoryId: item?.categoryId ?? "",
      cuisineId: item?.cuisineId ?? "",
      description: item?.description ?? "",
      price: item ? String(item.price) : "",
      location: item?.location ?? "",
      prepTimeMinutes: item?.prepTimeMinutes ? String(item.prepTimeMinutes) : "",
      variants: item?.variants.map((option) => ({ name: option.name, price: String(option.price) })) ?? [],
      addOns: item?.addOns.map((option) => ({ name: option.name, price: String(option.price) })) ?? [],
      dietaryTags: item?.dietaryTags ?? [],
    },
  });
  const variants = useFieldArray({ control, name: "variants" });
  const addOns = useFieldArray({ control, name: "addOns" });

  const create = useMutation({
    mutationFn: (payload: MenuItemPayload) => (item ? updateMenuItem(item.id, payload) : createMenuItem(payload)),
    onSuccess: () => {
      toast.success(item ? "Your changes were saved" : "Your dish was added and is waiting for review");
      queryClient.invalidateQueries({ queryKey: ["vendor-menu"] });
      if (item) queryClient.invalidateQueries({ queryKey: ["vendor-menu-item", item.id] });
      router.push("/dashboard/vendor/menu");
    },
    onError: (error) => toast.error(error.message),
  });

  function onSubmit(values: MenuItemFormValues) {
    if (images.length === 0) {
      setImagesError("Add at least one photo");
      return;
    }
    setImagesError("");

    create.mutate({
      itemName: values.itemName,
      categoryId: values.categoryId,
      cuisineId: values.cuisineId,
      description: values.description,
      price: Number(values.price),
      location: values.location?.trim() || undefined,
      images,
      variants: values.variants.map((option) => ({ name: option.name, price: Number(option.price) })),
      addOns: values.addOns.map((option) => ({ name: option.name, price: Number(option.price) })),
      dietaryTags: values.dietaryTags,
      prepTimeMinutes: values.prepTimeMinutes ? Number(values.prepTimeMinutes) : null,
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mx-auto max-w-3xl space-y-6">
      {item && item.status !== "pending" && (
        <p className="rounded-2xl border bg-card p-4 text-sm text-muted-foreground">
          Changing the details of a dish sends it back to the admin for another review before customers see the change.
        </p>
      )}
      <div className="space-y-4 rounded-2xl border bg-card p-5">
        <FormField label="Dish name" htmlFor="itemName" error={errors.itemName?.message}>
          <Input id="itemName" aria-invalid={!!errors.itemName} {...register("itemName")} />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Category" htmlFor="categoryId" error={errors.categoryId?.message}>
            <Select id="categoryId" defaultValue="" aria-invalid={!!errors.categoryId} {...register("categoryId")}>
              <option value="">Choose a category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </Select>
          </FormField>
          <FormField label="Cuisine" htmlFor="cuisineId" error={errors.cuisineId?.message}>
            <Select id="cuisineId" defaultValue="" aria-invalid={!!errors.cuisineId} {...register("cuisineId")}>
              <option value="">Choose a cuisine</option>
              {cuisines.map((cuisine) => (
                <option key={cuisine.id} value={cuisine.id}>
                  {cuisine.name}
                </option>
              ))}
            </Select>
          </FormField>
        </div>

        <FormField label="Description" htmlFor="description" error={errors.description?.message}>
          <textarea id="description" className={textareaClass} aria-invalid={!!errors.description} {...register("description")} />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-3">
          <FormField label="Price (USD)" htmlFor="price" error={errors.price?.message}>
            <Input id="price" inputMode="decimal" placeholder="9.50" aria-invalid={!!errors.price} {...register("price")} />
          </FormField>
          <FormField label="Preparation time (minutes, optional)" htmlFor="prepTimeMinutes" error={errors.prepTimeMinutes?.message}>
            <Input id="prepTimeMinutes" inputMode="numeric" placeholder="20" {...register("prepTimeMinutes")} />
          </FormField>
          <FormField label="Location (optional)" htmlFor="location" error={errors.location?.message}>
            <Input id="location" placeholder="Uses your restaurant area" {...register("location")} />
          </FormField>
        </div>
      </div>

      <div className="space-y-2 rounded-2xl border bg-card p-5">
        <ImageUploader label="Photos (up to five, the first is the main photo)" value={images} onChange={setImages} max={5} />
        {imagesError && (
          <p role="alert" className="text-sm text-destructive">
            {imagesError}
          </p>
        )}
      </div>

      <fieldset className="space-y-3 rounded-2xl border bg-card p-5">
        <legend className="px-1 text-sm font-semibold">Dietary tags</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {DIETARY_OPTIONS.map((option) => (
            <label key={option.value} className="flex items-center gap-2 text-sm">
              <input type="checkbox" value={option.value} className="size-4 accent-primary" {...register("dietaryTags")} />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <OptionList
        title="Sizes (optional)"
        hint="If you add sizes, each one has its own full price and the customer must pick one."
        addLabel="Add a size"
        rows={variants.fields}
        namePrefix="variants"
        register={register}
        remove={variants.remove}
        append={() => variants.append({ name: "", price: "" })}
        errors={errors.variants}
      />

      <OptionList
        title="Add-ons (optional)"
        hint="Extras the customer can add, the price is added to the dish."
        addLabel="Add an add-on"
        rows={addOns.fields}
        namePrefix="addOns"
        register={register}
        remove={addOns.remove}
        append={() => addOns.append({ name: "", price: "" })}
        errors={errors.addOns}
      />

      <div className="flex flex-wrap gap-3">
        <Button type="submit" size="lg" disabled={create.isPending}>
          {create.isPending ? "Saving..." : item ? "Save changes" : "Submit for review"}
        </Button>
        <Button asChild type="button" size="lg" variant="outline">
          <Link href="/dashboard/vendor/menu">Cancel</Link>
        </Button>
      </div>
    </form>
  );
}

type OptionListProps = {
  title: string;
  hint: string;
  addLabel: string;
  rows: { id: string }[];
  namePrefix: "variants" | "addOns";
  register: ReturnType<typeof useForm<MenuItemFormValues>>["register"];
  remove: (index: number) => void;
  append: () => void;
  errors: ReturnType<typeof useForm<MenuItemFormValues>>["formState"]["errors"]["variants"];
};

function OptionList({ title, hint, addLabel, rows, namePrefix, register, remove, append, errors }: OptionListProps) {
  return (
    <fieldset className="space-y-3 rounded-2xl border bg-card p-5">
      <legend className="px-1 text-sm font-semibold">{title}</legend>
      <p className="text-sm text-muted-foreground">{hint}</p>

      {rows.map((row, index) => (
        <div key={row.id} className="flex flex-wrap items-start gap-3">
          <div className="min-w-40 flex-1">
            <Input aria-label="Name" placeholder="Name" {...register(`${namePrefix}.${index}.name`)} />
            {errors?.[index]?.name && <p className="mt-1 text-sm text-destructive">{errors[index]?.name?.message}</p>}
          </div>
          <div className="w-32">
            <Input aria-label="Price" inputMode="decimal" placeholder="Price" {...register(`${namePrefix}.${index}.price`)} />
            {errors?.[index]?.price && <p className="mt-1 text-sm text-destructive">{errors[index]?.price?.message}</p>}
          </div>
          <Button type="button" variant="ghost" size="icon" aria-label="Remove" onClick={() => remove(index)}>
            <Trash2 />
          </Button>
        </div>
      ))}

      <Button type="button" variant="outline" size="sm" onClick={append}>
        <Plus />
        {addLabel}
      </Button>
    </fieldset>
  );
}
