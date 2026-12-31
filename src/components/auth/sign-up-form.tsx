"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FormField } from "@/components/auth/form-field";
import { GoogleButton } from "@/components/auth/google-button";
import { PasswordInput } from "@/components/auth/password-input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { signUpSchema, type SignUpValues } from "@/lib/validators/auth";

const roles = [
  { value: "customer", title: "Customer", text: "Order food and book tables" },
  { value: "vendor", title: "Restaurant owner", text: "List your restaurant and menu" },
] as const;

async function uploadImage(file: File) {
  const body = new FormData();
  body.append("image", file);
  const response = await fetch("/api/upload", { method: "POST", body });
  const result = await response.json().catch(() => null);
  if (!response.ok) throw new Error(result?.message ?? "The image could not be uploaded");
  return result.url as string;
}

export function SignUpForm({ defaultRole }: { defaultRole: "customer" | "vendor" }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<File | null>(null);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { role: defaultRole },
  });
  const role = watch("role");

  async function onSubmit(values: SignUpValues) {
    setLoading(true);

    let imageUrl: string | undefined;
    if (image) {
      try {
        imageUrl = await uploadImage(image);
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "The image could not be uploaded");
        toast.message("Your account will be created without a profile image");
      }
    }

    const { error } = await authClient.signUp.email({
      name: values.name,
      email: values.email,
      password: values.password,
      image: imageUrl,
      role: values.role,
      businessName: values.role === "vendor" ? values.businessName?.trim() : undefined,
    });
    setLoading(false);

    if (error) {
      toast.error(error.message ?? "Could not create your account");
      return;
    }

    toast.success("Your account is ready");
    router.push("/");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <fieldset className="grid gap-3 sm:grid-cols-2">
          <legend className="mb-1.5 text-sm font-medium">I am a</legend>
          {roles.map((item) => (
            <label
              key={item.value}
              className={cn(
                "cursor-pointer rounded-xl border p-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                role === item.value ? "border-primary bg-muted" : "hover:bg-muted/60",
              )}
            >
              <input type="radio" value={item.value} className="sr-only" {...register("role")} />
              <span className="block text-sm font-semibold">{item.title}</span>
              <span className="block text-xs text-muted-foreground">{item.text}</span>
            </label>
          ))}
        </fieldset>

        <FormField label="Full name" htmlFor="name" error={errors.name?.message}>
          <Input id="name" autoComplete="name" placeholder="Your full name" aria-invalid={!!errors.name} {...register("name")} />
        </FormField>

        {role === "vendor" && (
          <FormField label="Restaurant name" htmlFor="businessName" error={errors.businessName?.message}>
            <Input id="businessName" placeholder="Your restaurant name" aria-invalid={!!errors.businessName} {...register("businessName")} />
          </FormField>
        )}

        <FormField label="Email" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} {...register("email")} />
        </FormField>

        <FormField label="Password" htmlFor="password" error={errors.password?.message}>
          <PasswordInput id="password" autoComplete="new-password" placeholder="At least 6 characters" aria-invalid={!!errors.password} {...register("password")} />
        </FormField>

        <FormField label="Profile image (optional)" htmlFor="image">
          <Input
            id="image"
            type="file"
            accept="image/*"
            className="h-auto py-2 file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1.5 file:text-sm"
            onChange={(event) => setImage(event.target.files?.[0] ?? null)}
          />
        </FormField>

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        OR
        <span className="h-px flex-1 bg-border" />
      </div>

      <GoogleButton label="Sign up with Google" />

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/sign-in" className="font-semibold text-foreground hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
