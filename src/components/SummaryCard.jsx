export function SummaryCard({ title, value, icon, tone }) {
  return (
    <article className="rounded-2xl border border-fintech-border bg-fintech-surface p-4 shadow-card">
      <div className="mb-3 inline-flex rounded-lg bg-slate-100 p-2 text-fintech-ink">{icon}</div>
      <p className="text-sm text-fintech-muted">{title}</p>
      <p className={`text-2xl font-bold ${tone}`}>{value}</p>
    </article>
  );
}