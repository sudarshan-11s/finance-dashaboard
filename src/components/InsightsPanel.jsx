function InsightCard({ label, value }) {
  return (
    <div className="rounded-xl border border-fintech-border bg-slate-50 p-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-fintech-muted">{label}</p>
      <p className="mt-1 text-sm text-fintech-ink">{value}</p>
    </div>
  );
}

export function InsightsPanel({ insights }) {
  return (
    <article className="rounded-2xl border border-fintech-border bg-fintech-surface p-4 shadow-card">
      <h2 className="mb-4 text-lg font-semibold text-fintech-ink">Insights Engine</h2>
      <div className="space-y-4">
        <InsightCard label="Big Spender" value={insights.bigSpender} />
        <InsightCard label="Budget Health" value={insights.budgetHealth} />
      </div>
    </article>
  );
}