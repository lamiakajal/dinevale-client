import Link from "next/link";
import { Button } from "@/components/ui/button";

type EmptyStateProps = {
  title: string;
  text: string;
  actionLabel?: string;
  actionHref?: string;
};

export function EmptyState({ title, text, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed px-6 py-16 text-center">
      <h2 className="mb-2 text-2xl font-bold">{title}</h2>
      <p className="mb-6 max-w-md text-muted-foreground">{text}</p>
      {actionLabel && actionHref && (
        <Button asChild>
          <Link href={actionHref}>{actionLabel}</Link>
        </Button>
      )}
    </div>
  );
}
