// a plain list with proportional bars, for a handful of categories
export function StatusBars({ counts, labels }: { counts: Record<string, number>; labels: Record<string, string> }) {
  const rows = Object.entries(labels).map(([key, label]) => ({ key, label, count: counts[key] ?? 0 }));
  const total = rows.reduce((sum, row) => sum + row.count, 0);

  if (total === 0) return <p className="py-6 text-center text-sm text-muted-foreground">Nothing in this period.</p>;

  return (
    <ul className="space-y-3">
      {rows.map((row) => (
        <li key={row.key} className="text-sm">
          <div className="mb-1 flex justify-between">
            <span>{row.label}</span>
            <span className="font-medium">{row.count}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary" style={{ width: `${(row.count / total) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
