import type { Metadata } from "next";
import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata: Metadata = { title: "Sign up" };

type SignUpPageProps = {
  searchParams: Promise<{ role?: string }>;
};

export default async function SignUpPage({ searchParams }: SignUpPageProps) {
  const { role } = await searchParams;

  return (
    <>
      <h1 className="mb-2 text-3xl font-bold">Create your account</h1>
      <p className="mb-8 text-muted-foreground">Join DineVale as a customer or list your restaurant.</p>
      <SignUpForm defaultRole={role === "vendor" ? "vendor" : "customer"} />
    </>
  );
}
