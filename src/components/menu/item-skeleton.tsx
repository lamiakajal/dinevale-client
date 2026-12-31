export function ItemSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading the dish" className="grid gap-10 lg:grid-cols-2">
      <div className="aspect-[4/3] animate-pulse rounded-2xl bg-muted" />
      <div className="space-y-4">
        <div className="h-5 w-1/3 animate-pulse rounded bg-muted" />
        <div className="h-10 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-24 animate-pulse rounded bg-muted" />
        <div className="h-72 animate-pulse rounded-2xl bg-muted" />
      </div>
    </div>
  );
}
