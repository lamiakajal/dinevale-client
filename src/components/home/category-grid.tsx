import Image from "next/image";
import Link from "next/link";
import { Utensils } from "lucide-react";
import { SectionHeading } from "@/components/home/section-heading";
import { Reveal } from "@/components/shared/reveal";
import type { Category } from "@/types/home";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading kicker="EXPLORE" title="Something for every craving" description="Jump straight to what you want." />
      <ul className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 md:grid-cols-6">
        {categories.map((category, i) => (
          <li key={category.slug}>
            <Reveal delay={(i % 6) * 0.06}>
              <Link href={`/menu?category=${category.slug}`} className="group flex flex-col items-center gap-3 text-center text-sm font-semibold focus-visible:outline-none">
                {/* every other plate floats out of step with its neighbour */}
                <span className="loop-float block w-full max-w-36" style={{ animationDelay: `${(i % 4) * 0.7}s` }}>
                  <span className="relative block aspect-square">
                    <span aria-hidden className="loop-spin absolute inset-0 rounded-full border-2 border-dashed border-secondary/50 group-hover:border-secondary group-focus-visible:border-solid group-focus-visible:border-ring" />
                    <span className="absolute inset-2 overflow-hidden rounded-full border bg-muted transition-transform duration-500 group-hover:scale-105">
                      {category.image ? (
                        <Image src={category.image} alt="" fill unoptimized={category.image.startsWith("http")} sizes="144px" className="object-cover transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110" />
                      ) : (
                        <Utensils aria-hidden className="absolute inset-0 m-auto size-8 text-muted-foreground" />
                      )}
                    </span>
                  </span>
                </span>
                <span className="rounded-full px-3 py-1 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">{category.name}</span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
