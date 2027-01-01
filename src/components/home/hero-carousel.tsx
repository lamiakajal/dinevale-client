"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { HeroSlide } from "@/types/home";

const SLIDE_INTERVAL = 6000;

export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const go = useCallback(
    (next: number) => setIndex((next + slides.length) % slides.length),
    [slides.length],
  );

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [paused, reduceMotion, slides.length]);

  const slide = slides[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured offers"
      className="relative overflow-hidden bg-ink pb-12 text-[#FFF9F0] md:h-[640px] md:pb-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchStart === null) return;
        const delta = e.changedTouches[0].clientX - touchStart;
        if (Math.abs(delta) > 40) go(index + (delta < 0 ? 1 : -1));
        setTouchStart(null);
      }}
    >
      {/* on phones the photo sits above the panel, on wider screens behind it */}
      <div className="relative h-56 sm:h-72 md:absolute md:inset-0 md:h-auto">
        <AnimatePresence>
          <motion.div
            key={slide.image}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.8 }}
          >
            <Image src={slide.image} alt={slide.alt} fill priority={index === 0} sizes="100vw" className="object-cover object-[70%_center]" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-center p-4 sm:px-6 md:h-full md:px-20">
        <motion.div
          key={slide.title}
          className="rounded-2xl border border-white/10 bg-[#120D0C]/85 p-6 backdrop-blur md:max-w-lg md:p-9"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-secondary">Delivery • Pickup • Table booking</p>
          <h1 className="mb-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{slide.title}</h1>
          <p className="mb-6 text-base text-[#FFF9F0]/85 sm:text-lg">{slide.text}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href={slide.primary.href}>{slide.primary.label}</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-secondary bg-transparent text-secondary hover:bg-secondary hover:text-[#1B1311]">
              <Link href={slide.secondary.href}>{slide.secondary.label}</Link>
            </Button>
          </div>
        </motion.div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-white/40 bg-black/40 text-white hover:bg-black/60 md:flex"
        onClick={() => go(index - 1)}
      >
        <ChevronLeft />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-white/40 bg-black/40 text-white hover:bg-black/60 md:flex"
        onClick={() => go(index + 1)}
      >
        <ChevronRight />
      </Button>

      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((item, i) => (
          <button
            key={item.image}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => go(i)}
            className={cn(
              "h-2.5 rounded-full transition-all",
              i === index ? "w-7 bg-secondary" : "w-2.5 bg-white/45 hover:bg-white/70",
            )}
          />
        ))}
      </div>
    </section>
  );
}
