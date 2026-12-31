export function MenuSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading the menu" className="space-y-6">
      <div className="h-11 animate-pulse rounded-lg bg-muted" />
      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <div className="hidden h-96 animate-pulse rounded-2xl bg-muted lg:block" />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border bg-card">
              <div className="aspect-[4/3] animate-pulse bg-muted" />
              <div className="space-y-3 p-4">
                <div className="h-5 w-2/3 animate-pulse rounded bg-muted" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
                <div className="h-9 animate-pulse rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
