import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";

export function PartnerCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-primary p-8 text-primary-foreground md:flex-row md:items-center md:p-12">
          <div>
            <h2 className="mb-2 text-3xl font-bold">Own a restaurant?</h2>
            <p className="max-w-lg text-white/85">
              Put your menu and your tables in front of hungry neighbors.
            </p>
          </div>
          <Button asChild size="lg" variant="secondary">
            <Link href="/sign-up?role=vendor">Become a partner</Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
