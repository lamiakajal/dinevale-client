"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

const dish = (file: string, name: string) => ({ src: `/images/menu/item-${file}.jpg`, name });

const dishes = [
  dish("pepperoni-pizza", "Pepperoni pizza"),
  dish("classic-cheeseburger", "Classic cheeseburger"),
  dish("beef-tacos", "Beef tacos"),
  dish("new-york-cheesecake-slice", "New York cheesecake"),
  dish("buffalo-wings", "Buffalo wings"),
  dish("pancake-stack-with-maple-syrup", "Pancakes"),
  dish("greek-salad", "Greek salad"),
  dish("iced-coffee", "Iced coffee"),
  dish("chicken-alfredo-pasta", "Alfredo pasta"),
  dish("crispy-chicken-bucket", "Chicken bucket"),
  dish("loaded-nachos", "Loaded nachos"),
  dish("waffles-with-berries", "Berry waffles"),
];

const SEATS = 6;

// one plate around the table changes at each step, the middle one once a round
export function PlateOrbit() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setStep((s) => s + 1), 2400);
    return () => clearInterval(timer);
  }, [paused]);

  // how many times the plate at this seat has been served
  const shown = (seat: number) => dishes[(seat + Math.floor((step + SEATS - seat) / (SEATS + 1)) * (SEATS + 1)) % dishes.length];
  const centre = shown(SEATS);
  const play = paused ? "paused" : "running";

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
      <div aria-hidden className="absolute inset-[14%] rounded-full border-2 border-dashed border-secondary/40" />

      <Link href={`/menu?search=${encodeURIComponent(centre.name)}`} className="absolute inset-[24%] overflow-hidden rounded-full border-8 border-card shadow-2xl">
        <Image key={centre.src} src={centre.src} alt={centre.name} fill priority sizes="(min-width: 1024px) 18rem, 52vw" className="plate-in object-cover" />
      </Link>

      <div className="loop-spin pointer-events-none absolute inset-0" style={{ animationDuration: "60s", animationPlayState: play }}>
        {Array.from({ length: SEATS }, (_, seat) => {
          const angle = (2 * Math.PI * seat) / SEATS - Math.PI / 2;
          const item = shown(seat);
          return (
            <div
              key={seat}
              className="pointer-events-auto absolute size-[24%] -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${(50 + 38 * Math.cos(angle)).toFixed(2)}%`, top: `${(50 + 38 * Math.sin(angle)).toFixed(2)}%` }}
            >
              {/* turns the other way so the food stays upright */}
              <div className="loop-spin size-full" style={{ animationDuration: "60s", animationDirection: "reverse", animationPlayState: play }}>
                <Link href={`/menu?search=${encodeURIComponent(item.name)}`} aria-label={item.name} className="relative block size-full overflow-hidden rounded-full border-4 border-card shadow-lg transition-transform hover:scale-110">
                  <Image key={item.src} src={item.src} alt="" fill sizes="(min-width: 1024px) 8rem, 24vw" className="plate-in object-cover" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play the dish slideshow" : "Pause the dish slideshow"}
        className="absolute bottom-0 right-0 grid size-10 place-items-center rounded-full border bg-card motion-reduce:hidden"
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>
    </div>
  );
}
