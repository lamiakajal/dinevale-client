import Image from "next/image";
import { ServiceDock } from "@/components/home/service-dock";

// a magazine style spread: words on one side, two overlapping photographs on the other
export function EditorialHero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8 lg:pt-12">
      <div className="grid items-center gap-8 lg:grid-cols-[5fr_6fr]">
        <div>
          <p className="mb-6 inline-block rounded-full border bg-muted px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-primary">
            ✦ AI-CURATED DINING
          </p>
          <h1 id="hero-title" className="text-5xl font-semibold leading-[1.05] text-primary sm:text-6xl xl:text-7xl">
            Savor the Moment. <em className="font-medium">Dine Your Way.</em>
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            Curated local kitchens, effortless pickup, and guaranteed table reservations.
          </p>
        </div>

        <div className="relative pb-10 sm:pr-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border">
            <Image src="/images/hero/hero-02.jpg" alt="A brick dining room with set tables and a wood-fired oven" fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 w-1/2 overflow-hidden rounded-2xl border-8 border-background">
            <div className="relative aspect-[4/3]">
              <Image src="/images/hero/hero-05.jpg" alt="A chocolate brownie topped with vanilla ice cream" fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover object-[70%_center]" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-6 max-w-4xl lg:-mt-4">
        <ServiceDock />
      </div>
    </section>
  );
}
