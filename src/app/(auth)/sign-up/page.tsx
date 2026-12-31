import { Suspense } from "react";
import type { Metadata } from "next";
import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata: Metadata = { title: "Sign up" };

type SignUpPageProps = {
  searchParams: Promise<{ role?: string }>;
};

async function RoleAwareForm({ searchParams }: SignUpPageProps) {
  const { role } = await searchParams;
  return <SignUpForm defaultRole={role === "vendor" ? "vendor" : "customer"} />;
}

export default function SignUpPage({ searchParams }: SignUpPageProps) {
  return (
    <>
      <h1 className="mb-2 text-3xl font-bold">Create your account</h1>
      <p className="mb-8 text-muted-foreground">Join DineVale as a customer or list your restaurant.</p>
      <Suspense fallback={<div aria-busy="true" className="h-96 animate-pulse rounded-2xl bg-muted" />}>
        <RoleAwareForm searchParams={searchParams} />
      </Suspense>
    </>
  );
}
