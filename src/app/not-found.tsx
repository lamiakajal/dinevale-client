import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";

export default function RootNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <Logo />
      <p className="mt-10 font-display text-8xl font-bold text-primary dark:text-secondary">404</p>
      <h1 className="mt-4 text-3xl font-bold">This page is not on the menu</h1>
      <p className="mt-2 max-w-md text-muted-foreground">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg">
          <Link href="/">Back to home</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/menu">Browse the menu</Link>
        </Button>
      </div>
    </main>
  );
}
