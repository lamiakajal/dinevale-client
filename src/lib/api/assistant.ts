import { apiFetch } from "@/lib/api/client";
import type { AssistantAnswer, ChatTurn } from "@/types/assistant";

export function askAssistant(messages: ChatTurn[]) {
  return apiFetch<AssistantAnswer>("/api/ai/assistant", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });
}
