import { statusLabel } from "@/components/orders/order-status-badge";
import type { OrderDto } from "@/types/order";

const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" });

export function OrderTimeline({ history }: { history: OrderDto["statusHistory"] }) {
  return (
    <ol className="space-y-4">
      {history.map((entry, i) => (
        <li key={`${entry.status}-${entry.at}`} className="flex gap-3">
          <span className="flex flex-col items-center">
            <span className="mt-1 size-3 rounded-full bg-primary" />
            {i < history.length - 1 && <span className="mt-1 w-px flex-1 bg-border" />}
          </span>
          <div className="pb-1">
            <p className="font-semibold">{statusLabel(entry.status)}</p>
            <p className="text-sm text-muted-foreground">{formatter.format(new Date(entry.at))}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
