export const OPEN_ASSISTANT = "dinevale:open-assistant";

// lets the hero and the header open the chat without sharing state through the whole tree
export function openAssistant(question?: string) {
  window.dispatchEvent(new CustomEvent<string | undefined>(OPEN_ASSISTANT, { detail: question }));
}
