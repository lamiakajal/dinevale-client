import Image from "next/image";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const words = [
  { text: "Pizza", image: "pepperoni-pizza" },
  { text: "Burgers", image: "classic-cheeseburger" },
  { text: "Tacos", image: "beef-tacos" },
  { text: "Pasta", image: "spaghetti-and-meatballs" },
  { text: "Wings", image: "honey-garlic-wings" },
  { text: "Desserts", image: "chocolate-brownie-with-ice-cream" },
];

const notes = ["Order delivery", "Skip the queue with pickup", "Choose your own table", "Pay cash on delivery", "Ask the concierge"];

// the list is drawn twice so moving by half of it loops without a seam
function Track({ reverse, children }: { reverse?: boolean; children: React.ReactNode }) {
  return (
    <div className={cn("marquee-track flex w-max", reverse && "marquee-reverse")}>
      <ul className="flex shrink-0 items-center">{children}</ul>
      <ul className="flex shrink-0 items-center">{children}</ul>
    </div>
  );
}

export function MarqueeRibbons() {
  return (
    <section aria-label="What is on DineVale" className="marquee overflow-hidden py-10">
      <p className="sr-only">
        {words.map((word) => word.text).join(", ")}. {notes.join(". ")}.
      </p>
      <div aria-hidden>
        <div className="-mx-4 -rotate-2 bg-[#521b41] py-5 text-white">
          <Track>
            {[...words, ...words].map((word, i) => (
              <li key={i} className="flex items-center gap-6 pr-6">
                <span className={cn("font-display text-4xl font-semibold sm:text-6xl", i % 2 === 1 && "italic text-[#f59e0b]")}>{word.text}</span>
                <span className="loop-spin relative size-12 shrink-0 overflow-hidden rounded-full border-2 border-[#f59e0b] sm:size-16">
                  <Image src={`/images/menu/item-${word.image}.jpg`} alt="" fill sizes="64px" className="object-cover" />
                </span>
              </li>
            ))}
          </Track>
        </div>
        <div className="-mx-4 -mt-3 rotate-1 bg-[#f59e0b] py-2.5 text-[#140a12]">
          <Track reverse>
            {[...notes, ...notes].map((note, i) => (
              <li key={i} className="flex items-center gap-5 pr-5 text-sm font-semibold uppercase tracking-[0.12em]">
                {note}
                <Sparkles className="size-4" />
              </li>
            ))}
          </Track>
        </div>
      </div>
    </section>
  );
}
