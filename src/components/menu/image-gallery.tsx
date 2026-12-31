"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type ImageGalleryProps = {
  images: string[];
  alt: string;
};

export function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [active, setActive] = useState(0);
  const sources = images.length > 0 ? images : ["/images/hero/hero-01.jpg"];

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border">
        <Image
          src={sources[active]}
          alt={alt}
          fill
          priority
          unoptimized={sources[active].startsWith("http")}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      {sources.length > 1 && (
        <ul className="flex gap-3">
          {sources.map((source, i) => (
            <li key={source}>
              <button
                type="button"
                aria-label={`Show image ${i + 1}`}
                aria-current={i === active}
                onClick={() => setActive(i)}
                className={cn(
                  "relative block size-20 overflow-hidden rounded-xl border-2",
                  i === active ? "border-primary" : "border-transparent opacity-70 hover:opacity-100",
                )}
              >
                <Image src={source} alt="" fill unoptimized={source.startsWith("http")} sizes="80px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
