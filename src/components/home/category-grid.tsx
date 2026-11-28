import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/home/section-heading";
import { Reveal } from "@/components/shared/reveal";
import type { Category } from "@/types/home";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
      <SectionHeading
        kicker="EXPLORE"
        title="Something for every craving"
        description="Jump straight to what you want."
      />
      <Reveal>
        <ul className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/menu?category=${category.slug}`}
                className="group flex flex-col items-center gap-2 text-center text-sm font-medium"
              >
                <span className="relative aspect-square w-full max-w-32 overflow-hidden rounded-full border shadow-sm transition-transform group-hover:-translate-y-1">
                  <Image src={category.image} alt="" fill sizes="128px" className="object-cover" />
                </span>
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
