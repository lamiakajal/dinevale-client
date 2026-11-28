import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("font-display text-2xl font-bold tracking-tight", className)}>
      DineVale
      <span aria-hidden className="ml-0.5 inline-block size-2 rounded-full bg-primary" />
    </Link>
  );
}
