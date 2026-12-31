import { z } from "zod";
import { MIN_LEAD_MINUTES } from "@/lib/constants";

export const checkoutSchema = z
  .object({
    mode: z.enum(["delivery", "pickup"]),
    date: z.string().min(1, "Choose a date"),
    time: z.string().min(1, "Choose a time"),
    address: z.string().trim().max(200).optional(),
    phone: z.string().trim().regex(/^[+\d][\d\s-]{6,19}$/, "Enter a valid phone number"),
    note: z.string().trim().max(300).optional(),
  })
  .refine((values) => values.mode !== "delivery" || (values.address?.trim().length ?? 0) >= 8, {
    path: ["address"],
    message: "Enter your delivery address",
  })
  .refine(
    (values) => {
      const time = new Date(`${values.date}T${values.time}`).getTime();
      return !Number.isNaN(time) && time >= Date.now() + MIN_LEAD_MINUTES * 60_000;
    },
    { path: ["time"], message: `Choose a time at least ${MIN_LEAD_MINUTES} minutes from now` },
  );

export type CheckoutValues = z.infer<typeof checkoutSchema>;
