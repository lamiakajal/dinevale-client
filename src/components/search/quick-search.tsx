"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Search, Store, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getMenu } from "@/lib/api/menu";
import { getRestaurants } from "@/lib/api/restaurants";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

type Result = { href: string; title: string; detail: string; kind: "dish" | "restaurant" };

async function search(term: string): Promise<Result[]> {
  const [menu, places] = await Promise.all([getMenu({ search: term, limit: "5" }), getRestaurants({ search: term, limit: "4" })]);

  return [
    ...places.items.map((place): Result => ({ href: `/restaurants/${place.slug}`, title: place.name, detail: `${place.area}, ${place.city}`, kind: "restaurant" })),
    ...menu.items.map((item): Result => ({ href: `/menu/${item.id}`, title: item.itemName, detail: `${formatPrice(item.price)} · ${item.restaurant.name}`, kind: "dish" })),
  ];
}

export function QuickSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [term, setTerm] = useState("");
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // wait for a pause in typing before asking the API
  useEffect(() => {
    const timer = setTimeout(() => {
      setTerm(text.trim());
      setActive(0);
    }, 250);
    return () => clearTimeout(timer);
  }, [text]);

  const results = useQuery({ queryKey: ["quick-search", term], queryFn: () => search(term), enabled: open && term.length >= 2 });
  const items = term.length >= 2 ? (results.data ?? []) : [];

  function go(href: string) {
    setOpen(false);
    setText("");
    router.push(href);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((index) => (items.length === 0 ? 0 : (index + step + items.length) % items.length));
    }
    if (event.key === "Enter" && items[active]) go(items[active].href);
  }

  return (
    <>
      <Button variant="ghost" size="icon" aria-label="Search (Ctrl K)" onClick={() => setOpen(true)}>
        <Search />
      </Button>

      {open && (
        // the header blurs what is behind it, so the panel hangs from the header itself
        <div role="dialog" aria-modal="true" aria-label="Search DineVale" className="absolute inset-x-0 top-full z-50 flex h-[calc(100dvh-4rem)] justify-center bg-ink/70 p-4" onMouseDown={() => setOpen(false)}>
          <div className="h-fit w-full max-w-xl overflow-hidden rounded-2xl border bg-popover text-popover-foreground" onMouseDown={(e) => e.stopPropagation()}>
            <input
              autoFocus
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={onKeyDown}
              maxLength={80}
              aria-label="Search dishes and restaurants"
              placeholder="Search dishes and restaurants"
              className="h-14 w-full border-b bg-transparent px-4 outline-none"
            />
            <ul className="max-h-[50dvh] overflow-y-auto p-2" aria-live="polite">
              {items.map((item, i) => (
                <li key={item.href}>
                  <button type="button" onClick={() => go(item.href)} onMouseEnter={() => setActive(i)} className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left", i === active && "bg-muted")}>
                    {item.kind === "dish" ? <UtensilsCrossed className="size-4 shrink-0" /> : <Store className="size-4 shrink-0" />}
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold">{item.title}</span>
                      <span className="block truncate text-xs text-muted-foreground">{item.detail}</span>
                    </span>
                  </button>
                </li>
              ))}
              {items.length === 0 && (
                <li className="px-3 py-4 text-sm text-muted-foreground">
                  {term.length < 2 ? "Type at least two letters." : results.isFetching ? "Searching..." : results.isError ? "Search is not available right now." : "Nothing found."}
                </li>
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
