import { Star } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";
import { Reveal } from "@/components/shared/reveal";
import type { Testimonial } from "@/types/sections";

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <SectionHeading kicker="GUESTS" title="What guests say" />
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.name} delay={i * 0.06} className="h-full">
            <figure className="flex h-full flex-col rounded-2xl border bg-card p-6 shadow-sm">
              <div className="mb-3 flex gap-0.5" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, n) => (
                  <Star key={n} className="size-4 fill-secondary text-secondary" />
                ))}
              </div>
              <blockquote className="mb-4 flex-1">&ldquo;{item.quote}&rdquo;</blockquote>
              <figcaption className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{item.name}</span> · {item.detail}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
