import type { SVGProps } from "react";
import { cn } from "@/lib/utils";
import "./logo-animation.css";

type LogoMarkProps = SVGProps<SVGSVGElement> & {
  loop?: boolean;
};

export function LogoMark({ loop = false, className, ...props }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("dv-logo", loop && "dv-loop", className)}
      {...props}
    >
      <circle cx="32" cy="32" r="30" fill="#C2262E" />
      <circle cx="32" cy="32" r="27" fill="none" stroke="#E9B44C" strokeWidth="1.2" />
      <g className="dv-steam" fill="none" stroke="#E9B44C" strokeWidth="1.7" strokeLinecap="round">
        <path d="M26 38c-2-2 2-4 0-6s2-4 0-6" />
        <path d="M32 38c-2-2 2-4 0-6s2-4 0-6" />
        <path d="M38 38c-2-2 2-4 0-6s2-4 0-6" />
      </g>
      <path d="M15 43H49" stroke="#FFF9F0" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M20 47.5H44" stroke="#FFF9F0" strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
      <g className="dv-lid">
        <path d="M18 43a14 14 0 0 1 28 0" fill="none" stroke="#FFF9F0" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="32" cy="26" r="2.4" fill="#E9B44C" />
        <path d="M23 38a9 9 0 0 1 4.5-5.5" fill="none" stroke="#FFF9F0" strokeWidth="1.6" strokeLinecap="round" opacity=".65" />
      </g>
      <path
        className="dv-spark"
        d="M45 16l1.4 3.2L49.6 20.6 46.4 22 45 25.2 43.6 22 40.4 20.6 43.6 19.2z"
        fill="#E9B44C"
      />
    </svg>
  );
}
