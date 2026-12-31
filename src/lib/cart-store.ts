import { useSyncExternalStore } from "react";

export type CartLine = {
  lineId: string;
  itemId: string;
  name: string;
  image: string;
  restaurantId: string;
  restaurantName: string;
  restaurantSlug: string;
  variant: string | null;
  addOns: string[];
  unitPrice: number;
  quantity: number;
};

type CartState = { lines: CartLine[] };

const STORAGE_KEY = "dinevale-cart";
const MAX_QUANTITY = 20;
const EMPTY: CartState = { lines: [] };

let state: CartState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function parse(raw: string | null): CartState {
  try {
    const data = raw ? JSON.parse(raw) : null;
    return Array.isArray(data?.lines) ? { lines: data.lines } : EMPTY;
  } catch {
    return EMPTY;
  }
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  state = parse(localStorage.getItem(STORAGE_KEY));

  // keep other tabs in step
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return;
    state = parse(event.newValue);
    listeners.forEach((listener) => listener());
  });
}

function commit(next: CartState) {
  state = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // the cart still works for this visit if storage is blocked
  }
  listeners.forEach((listener) => listener());
}

function makeLineId(line: Pick<CartLine, "itemId" | "variant" | "addOns">) {
  return `${line.itemId}|${line.variant ?? ""}|${[...line.addOns].sort().join(",")}`;
}

export const cartStore = {
  subscribe(listener: () => void) {
    load();
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  getSnapshot() {
    load();
    return state;
  },
  getServerSnapshot() {
    return EMPTY;
  },

  // a cart holds food from one restaurant at a time
  add(input: Omit<CartLine, "lineId">) {
    load();
    if (state.lines.length > 0 && state.lines[0].restaurantId !== input.restaurantId) {
      return "other-restaurant" as const;
    }

    const lineId = makeLineId(input);
    const existing = state.lines.find((line) => line.lineId === lineId);

    commit({
      lines: existing
        ? state.lines.map((line) =>
            line.lineId === lineId ? { ...line, quantity: Math.min(MAX_QUANTITY, line.quantity + input.quantity) } : line,
          )
        : [...state.lines, { ...input, lineId }],
    });
    return "added" as const;
  },
  replaceWith(input: Omit<CartLine, "lineId">) {
    load();
    commit({ lines: [{ ...input, lineId: makeLineId(input) }] });
  },
  setQuantity(lineId: string, quantity: number) {
    load();
    const next = Math.max(1, Math.min(MAX_QUANTITY, quantity));
    commit({ lines: state.lines.map((line) => (line.lineId === lineId ? { ...line, quantity: next } : line)) });
  },
  remove(lineId: string) {
    load();
    commit({ lines: state.lines.filter((line) => line.lineId !== lineId) });
  },
  clear() {
    load();
    commit(EMPTY);
  },
};

export function useCart() {
  const current = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);

  return {
    lines: current.lines,
    count: current.lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal: current.lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0),
  };
}
