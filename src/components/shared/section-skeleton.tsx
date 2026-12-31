export function SectionSkeleton({ height = "h-80" }: { height?: string }) {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:px-8" aria-busy="true">
      <div className={`${height} animate-pulse rounded-2xl bg-muted`} />
    </div>
  );
}
