import Link from "next/link";
import { LogoMark } from "@/components/brand/logo-mark";
import { cn } from "@/lib/utils";

const letters = "DineVale".split("");

const sizes = {
  lg: { mark: "size-9 sm:size-11", name: "text-xl sm:text-[28px]", tagline: "text-[9px]" },
  sm: { mark: "size-9", name: "text-2xl", tagline: "text-[8px]" },
};

type LogoProps = {
  className?: string;
  tagline?: boolean;
  size?: keyof typeof sizes;
};

export function Logo({ className, tagline = true, size = "lg" }: LogoProps) {
  const s = sizes[size];

  return (
    <Link href="/" aria-label="DineVale home" className={cn("dv-logo flex items-center gap-2.5", className)}>
      <LogoMark className={cn(s.mark, "shrink-0")} />
      <span className="flex flex-col leading-none">
        <span aria-hidden="true" className={cn("flex font-display font-bold tracking-tight", s.name)}>
          {letters.map((letter, i) => (
            <span
              key={i}
              className={cn("dv-wave-letter", i < 4 ? "text-[#C2262E] dark:text-[#E5484F]" : "text-[#EE7A12]")}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {letter}
            </span>
          ))}
        </span>
        <span className="sr-only">DineVale</span>
        {tagline && (
          <span className={cn("mt-1 hidden font-semibold tracking-[0.24em] text-foreground sm:block", s.tagline)}>
            ORDER · DINE · ENJOY
          </span>
        )}
      </span>
    </Link>
  );
}
