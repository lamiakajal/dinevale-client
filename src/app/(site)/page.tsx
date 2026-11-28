import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-xl space-y-6">
        <h1 className="text-5xl font-bold leading-tight">Great food, at your door or your table.</h1>
        <p className="text-lg text-muted-foreground">
          Order from local restaurants for delivery or pickup, or book a table and dine in.
        </p>
        <div className="flex gap-3">
          <Button size="lg" asChild>
            <Link href="/menu">Order online</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/book-a-table">Book a table</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
