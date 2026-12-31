import Link from "next/link";
import { Button } from "@/components/ui/button";

type ErrorStateProps = {
  message: string;
  retryHref: string;
};

export function ErrorState({ message, retryHref }: ErrorStateProps) {
  return (
    <div role="alert" className="flex flex-col items-center rounded-2xl border border-destructive/40 px-6 py-16 text-center">
      <h2 className="mb-2 text-2xl font-bold">Something went wrong</h2>
      <p className="mb-6 max-w-md text-muted-foreground">{message}</p>
      <Button asChild variant="outline">
        <Link href={retryHref}>Try again</Link>
      </Button>
    </div>
  );
}
