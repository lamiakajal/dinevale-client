import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

// false while the server renders and during hydration, true afterwards
export function useMounted() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
