"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openAssistant } from "@/lib/assistant-events";

const prompts = ["Something light for lunch", "A table for two tonight", "Best desserts right now"];

export function ConciergeBanner() {
  return (
    <section aria-labelledby="concierge-title" className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
      <div className="rounded-2xl border bg-muted p-8 text-center sm:p-12">
        <Sparkles className="mx-auto mb-4 size-6 text-secondary" aria-hidden />
        <h2 id="concierge-title" className="text-3xl font-semibold">Not sure what you feel like?</h2>
        <p className="mx-auto mt-2 max-w-lg text-muted-foreground">
          Tell the concierge and it suggests real dishes and restaurants from DineVale.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {prompts.map((prompt) => (
            <Button key={prompt} variant="outline" className="bg-card" onClick={() => openAssistant(prompt)}>
              {prompt}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
