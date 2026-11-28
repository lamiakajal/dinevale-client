import { SectionHeading } from "@/components/home/section-heading";
import { Reveal } from "@/components/shared/reveal";
import type { Step } from "@/types/sections";

export function HowItWorks({ steps }: { steps: Step[] }) {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <SectionHeading
        kicker="HOW IT WORKS"
        title="From craving to table in four steps"
        description="Delivery, pickup or dine-in, the flow is just as simple."
      />
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title}>
            <Reveal delay={i * 0.06} className="h-full">
              <div className="h-full rounded-2xl border bg-card p-6 shadow-sm">
                <span className="mb-4 flex size-10 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <h3 className="mb-1 text-xl font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
