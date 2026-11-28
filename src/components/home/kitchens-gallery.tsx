import Image from "next/image";
import { SectionHeading } from "@/components/home/section-heading";
import { Reveal } from "@/components/shared/reveal";
import type { GalleryImage } from "@/types/sections";

export function KitchensGallery({ images }: { images: GalleryImage[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <SectionHeading
        kicker="INSIDE THE KITCHENS"
        title="Crafted fresh, served warm"
        description="A look inside the restaurants on DineVale."
      />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {images.map((image, i) => (
          <Reveal key={image.src} delay={i * 0.06}>
            <figure className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-sm font-medium text-white">
                {image.caption}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
