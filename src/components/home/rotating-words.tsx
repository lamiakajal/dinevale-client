"use client";

import { useEffect, useState } from "react";

export function RotatingWords({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), 2200);
    return () => clearInterval(timer);
  }, [words.length]);

  return (
    <span key={index} className="word-in inline-block">
      {words[index]}
    </span>
  );
}
