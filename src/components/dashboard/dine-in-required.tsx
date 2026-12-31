import { EmptyState } from "@/components/shared/empty-state";

// shown when the restaurant has not turned on dine-in or has no profile yet
export function DineInRequired({ message }: { message: string }) {
  return (
    <EmptyState
      title="Turn on dine-in first"
      text={`${message}. Open your restaurant profile and tick Dine-in under the services you offer.`}
      actionLabel="Open my restaurant"
      actionHref="/dashboard/vendor/restaurant"
    />
  );
}
