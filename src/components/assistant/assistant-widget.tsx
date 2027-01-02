"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { MessageCircle, Send, X } from "lucide-react";
import { CartProposal } from "@/components/assistant/cart-proposal";
import { ResultCard } from "@/components/assistant/result-card";
import { Button } from "@/components/ui/button";
import { askAssistant } from "@/lib/api/assistant";
import { OPEN_ASSISTANT } from "@/lib/assistant-events";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { AssistantAnswer, ChatTurn } from "@/types/assistant";

type Message = ChatTurn & { answer?: AssistantAnswer };

const starters = ["Suggest something spicy", "Where can I book a table?", "How do I order for pickup?"];

function bookingHref({ restaurantSlug, date, partySize, time }: NonNullable<AssistantAnswer["availability"]>) {
  const query = new URLSearchParams({ date, party: String(partySize) });
  if (time) query.set("time", time);
  return `/restaurants/${restaurantSlug}?${query.toString()}`;
}

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const ask = useMutation({
    mutationFn: askAssistant,
    onSuccess: (answer) => setMessages((all) => [...all, { role: "assistant", text: answer.reply, answer }]),
  });

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages, ask.isPending, open]);

  function history(all: Message[]) {
    // the server takes ten short turns at most
    return all.slice(-9).map(({ role, text }) => ({ role, text: text.slice(0, 600) }));
  }

  function send(text: string) {
    const question = text.trim();
    if (!question || ask.isPending) return;
    const next: Message[] = [...messages, { role: "user", text: question }];
    setMessages(next);
    setDraft("");
    ask.mutate(history(next));
  }

  useEffect(() => {
    const onOpen = (event: Event) => {
      setOpen(true);
      const question = (event as CustomEvent<string | undefined>).detail;
      if (question) send(question);
    };
    window.addEventListener(OPEN_ASSISTANT, onOpen);
    return () => window.removeEventListener(OPEN_ASSISTANT, onOpen);
  });

  const close = () => setOpen(false);
  const last = messages.at(-1);
  const chips = messages.length === 0 ? starters : (last?.answer?.suggestions ?? []);

  return (
    <div className="print:hidden" onKeyDown={(e) => e.key === "Escape" && close()}>
      {open && (
        <section
          role="dialog"
          aria-label="DineVale assistant"
          className="fixed inset-x-3 bottom-20 z-[60] flex h-[min(34rem,calc(100dvh-7rem))] flex-col overflow-hidden rounded-2xl border bg-background text-foreground shadow-2xl sm:left-auto sm:right-5 sm:w-96"
        >
          <header className="flex items-center justify-between border-b bg-primary px-4 py-3 text-primary-foreground">
            <div>
              <h2 className="text-base font-bold">DineVale assistant</h2>
              <p className="text-xs opacity-90">Food, restaurants and table bookings</p>
            </div>
            <button type="button" onClick={close} aria-label="Close assistant" className="rounded-md p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <X className="size-5" />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto p-3" aria-live="polite">
            {messages.length === 0 && <p className="text-sm text-muted-foreground">Ask me what to eat, where to book, or how ordering works.</p>}

            {messages.map((message, i) => (
              <div key={i} className="space-y-2">
                <p className={cn("w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm", message.role === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-muted")}>
                  {message.text}
                </p>
                {message.answer?.dishes.map((dish) => (
                  <ResultCard key={dish.id} href={`/menu/${dish.id}`} title={dish.name} detail={`${formatPrice(dish.price)} · ${dish.restaurantName}`} image={dish.image} rating={dish.rating} reviewCount={dish.reviewCount} onOpen={close} />
                ))}
                {message.answer?.restaurants.map((place) => (
                  <ResultCard key={place.slug} href={`/restaurants/${place.slug}`} title={place.name} detail={place.area} image={place.image} rating={place.rating} reviewCount={place.reviewCount} onOpen={close} />
                ))}
                {message.answer?.availability && (
                  <div className="rounded-xl border bg-card p-3 text-sm">
                    <p className="font-semibold">
                      Tables on {message.answer.availability.date} for {message.answer.availability.partySize}
                    </p>
                    <p className="text-muted-foreground">
                      {message.answer.availability.times.length > 0 ? message.answer.availability.times.join(", ") : "No free table that day."}
                    </p>
                    <Link href={bookingHref(message.answer.availability)} onClick={close} className="mt-1 inline-block font-medium text-primary underline">
                      {message.answer.availability.time ? `Review booking at ${message.answer.availability.time}` : "Open booking"}
                    </Link>
                  </div>
                )}
                {message.answer?.cart && <CartProposal proposal={message.answer.cart} onOpen={close} />}
              </div>
            ))}

            {ask.isPending && <p role="status" className="w-fit animate-pulse rounded-2xl bg-muted px-3 py-2 text-sm">Looking that up...</p>}
            {ask.isError && (
              <div role="alert" className="rounded-xl border border-primary/50 p-3 text-sm">
                <p>{ask.error.message}</p>
                <button type="button" className="mt-1 font-medium text-primary underline" onClick={() => ask.mutate(history(messages))}>
                  Try again
                </button>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {chips.length > 0 && !ask.isPending && (
            <div className="flex gap-2 overflow-x-auto px-3 pb-2">
              {chips.map((chip) => (
                <button key={chip} type="button" onClick={() => send(chip)} className="shrink-0 rounded-full border px-3 py-1 text-xs hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {chip}
                </button>
              ))}
            </div>
          )}

          <form
            className="flex gap-2 border-t p-3"
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
          >
            <input
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={600}
              aria-label="Your question"
              placeholder="Type your question"
              className="h-10 min-w-0 flex-1 rounded-lg border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button type="submit" size="icon" aria-label="Send" disabled={!draft.trim() || ask.isPending}>
              <Send />
            </Button>
          </form>
        </section>
      )}

      <Button
        size="icon"
        aria-label={open ? "Close assistant" : "Open assistant"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 right-4 z-[60] size-14 rounded-full shadow-lg sm:right-5"
      >
        {open ? <X /> : <MessageCircle />}
      </Button>
    </div>
  );
}
