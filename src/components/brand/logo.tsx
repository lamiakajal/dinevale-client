import Link from "next/link";
import { LogoMark } from "@/components/brand/logo-mark";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  tagline?: boolean;
};

export function Logo({ className, tagline = true }: LogoProps) {
  return (
    <Link href="/" aria-label="DineVale home" className={cn("dv-logo flex items-center gap-2.5", className)}>
      <LogoMark className="size-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-2xl font-bold tracking-tight">
          <span className="text-[#C2262E] dark:text-[#E5484F]">Dine</span>
          <span className="text-[#EE7A12]">Vale</span>
        </span>
        {tagline && (
          <span className="mt-1 text-[9px] font-semibold tracking-[0.24em] text-foreground">
            ORDER · DINE · ENJOY
          </span>
        )}
      </span>
    </Link>
  );
}
