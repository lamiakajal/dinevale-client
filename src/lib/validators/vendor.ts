import { z } from "zod";

export const restaurantFormSchema = z.object({
  name: z.string().trim().min(2, "Enter the restaurant name").max(80),
  description: z.string().trim().max(500, "Keep it under 500 characters").optional(),
  cuisineIds: z.array(z.string()).min(1, "Choose at least one cuisine").max(5, "Choose up to five cuisines"),
  area: z.string().trim().min(2, "Enter the area").max(80),
  city: z.string().trim().min(2, "Enter the city").max(80),
  serviceModes: z.array(z.enum(["delivery", "pickup", "dine-in"])).min(1, "Choose at least one service"),
});

export type RestaurantFormValues = z.infer<typeof restaurantFormSchema>;

// prices are typed as text and turned into numbers when the form is sent
const price = z.string().trim().regex(/^\d{1,3}(\.\d{1,2})?$/, "Enter a price like 9.50");

const option = z.object({
  name: z.string().trim().min(1, "Enter a name").max(40),
  price,
});

export const menuItemFormSchema = z.object({
  itemName: z.string().trim().min(2, "Enter the dish name").max(80),
  categoryId: z.string().min(1, "Choose a category"),
  cuisineId: z.string().min(1, "Choose a cuisine"),
  description: z.string().trim().min(10, "Write at least 10 characters").max(600, "Keep it under 600 characters"),
  price,
  location: z.string().trim().max(120).optional(),
  prepTimeMinutes: z
    .string()
    .trim()
    .regex(/^(\d{1,3})?$/, "Enter minutes as a number")
    .optional(),
  variants: z.array(option).max(5, "Up to five sizes"),
  addOns: z.array(option).max(10, "Up to ten add-ons"),
  dietaryTags: z.array(z.string()),
});

export type MenuItemFormValues = z.infer<typeof menuItemFormSchema>;
