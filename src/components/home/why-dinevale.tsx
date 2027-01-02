import { ShieldCheck, Star, Store, Truck, UtensilsCrossed, Wallet } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";
import { Reveal } from "@/components/shared/reveal";
import type { Feature, FeatureIcon } from "@/types/sections";

const icons: Record<FeatureIcon, typeof Store> = {
  store: Store,
  modes: UtensilsCrossed,
  reviewed: ShieldCheck,
  tracking: Truck,
  reviews: Star,
  prices: Wallet,
};

export function WhyDineVale({ features }: { features: Feature[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <SectionHeading
        kicker="WHY DINEVALE"
        title="Everything in one place"
        description="Ordering, booking and reviews, without the hassle."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, i) => {
          const Icon = icons[feature.icon];
          return (
            <Reveal key={feature.title} delay={(i % 3) * 0.06} className="h-full">
              <div className="h-full rounded-2xl border bg-card p-6 shadow-sm">
                <span className="loop-float mb-4 flex size-11 items-center justify-center rounded-xl bg-muted text-primary dark:text-secondary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mb-1 text-xl font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
