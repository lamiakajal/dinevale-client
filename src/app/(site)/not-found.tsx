import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function SiteNotFound() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="font-display text-8xl font-bold text-primary dark:text-secondary">404</p>
      <h1 className="mt-4 text-3xl font-bold">We could not find that</h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        The dish or page you are looking for does not exist, or it is no longer available.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg">
          <Link href="/menu">Browse the menu</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    </div>
  );
}
