"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// the server renders the launch year, the browser swaps in the current one
export function CopyrightYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );

  return <>{year}</>;
}
