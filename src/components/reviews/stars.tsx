"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarDisplay({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("flex gap-0.5", className)} role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} className={cn("size-4", star <= Math.round(value) ? "fill-secondary text-secondary" : "text-muted-foreground/40")} />
      ))}
    </span>
  );
}

type StarInputProps = {
  value: number;
  onChange: (value: number) => void;
  label: string;
};

// five buttons that behave like a radio group, so it works with a keyboard and a screen reader
export function StarInput({ value, onChange, label }: StarInputProps) {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} ${star === 1 ? "star" : "stars"}`}
          onClick={() => onChange(star === value ? 0 : star)}
          className="rounded p-0.5 outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Star className={cn("size-7 transition-colors", star <= value ? "fill-secondary text-secondary" : "text-muted-foreground/50")} />
        </button>
      ))}
    </div>
  );
}
