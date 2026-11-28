import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import type { Banner } from "@/types/sections";

export function PromoBanners({ banners }: { banners: Banner[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="grid gap-5 md:grid-cols-2">
        {banners.map((banner) => (
          <Reveal key={banner.title} className="h-full">
            <div className="relative flex min-h-[280px] items-center overflow-hidden rounded-3xl text-white">
              <Image
                src={banner.image}
                alt={banner.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/10" />
              <div className="relative z-10 max-w-sm p-8">
                <h3 className="mb-2 text-3xl font-bold">{banner.title}</h3>
                <p className="mb-5 text-white/85">{banner.text}</p>
                <Button asChild variant="secondary">
                  <Link href={banner.cta.href}>{banner.cta.label}</Link>
                </Button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
