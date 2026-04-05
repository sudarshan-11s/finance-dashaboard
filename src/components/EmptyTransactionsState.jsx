import { CircleAlert } from 'lucide-react';

export function EmptyTransactionsState() {
  return (
    <div className="flex h-56 flex-col items-center justify-center rounded-xl border border-dashed border-fintech-border bg-slate-50 px-6 text-center">
      <CircleAlert size={28} className="mb-2 text-fintech-muted" />
      <p className="text-base font-medium text-fintech-ink">No transactions found</p>
      <p className="text-sm text-fintech-muted">Try adjusting the search or type filter.</p>
    </div>
  );
}