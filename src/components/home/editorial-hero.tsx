import Link from "next/link";
import { Armchair, Banknote, Bike, CakeSlice, Coffee, Pizza, Salad, Sparkles } from "lucide-react";
import { PlateOrbit } from "@/components/home/plate-orbit";
import { RotatingWords } from "@/components/home/rotating-words";
import { ServiceDock } from "@/components/home/service-dock";
import { Button } from "@/components/ui/button";

const perks = [
  { Icon: Bike, text: "Delivery or pickup" },
  { Icon: Armchair, text: "Pick your own table" },
  { Icon: Banknote, text: "Cash on delivery" },
];

const drifting = [
  { Icon: Pizza, place: "left-[2%] top-[1%]", delay: "0s" },
  { Icon: Coffee, place: "left-[45%] top-[6%]", delay: "1.4s" },
  { Icon: Salad, place: "right-[5%] top-[42%]", delay: "2.6s" },
  { Icon: CakeSlice, place: "left-[38%] top-[55%]", delay: "3.5s" },
];

// words on the left, a laid table that slowly turns on the right
export function EditorialHero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-10">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="loop-float absolute -right-32 -top-32 size-[32rem] rounded-full bg-secondary/15 blur-3xl" />
        <div className="loop-float absolute -bottom-40 -left-32 size-[28rem] rounded-full bg-primary/10 blur-3xl" style={{ animationDelay: "2s" }} />
        {drifting.map(({ Icon, place, delay }) => (
          <span key={delay} className={`loop-float absolute hidden text-secondary/40 md:block ${place}`} style={{ animationDelay: delay }}>
            <Icon className="size-8" />
          </span>
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm font-semibold">
            <Sparkles className="size-4 text-secondary" aria-hidden />
            Tonight: <RotatingWords words={["wood-fired pizza", "juicy burgers", "street tacos", "cheesecake"]} />
          </p>
          <h1 id="hero-title" className="mt-6 text-5xl font-semibold leading-[1.05] text-primary sm:text-6xl xl:text-7xl">
            Savor the moment. <em className="text-shimmer font-medium">Dine your way.</em>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-lg text-muted-foreground lg:mx-0">
            Curated local kitchens, effortless pickup, and guaranteed table reservations.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button asChild size="lg">
              <Link href="/menu">Order now</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/book-a-table">Book a table</Link>
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-2 text-sm font-medium lg:justify-start">
            {perks.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-2 rounded-full border bg-card py-1.5 pl-2 pr-4">
                <span className="grid size-7 place-items-center rounded-full bg-muted">
                  <Icon className="size-4 text-secondary" aria-hidden />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <PlateOrbit />
      </div>

      <div className="relative mx-auto max-w-4xl px-4">
        <ServiceDock />
      </div>
    </section>
  );
}
