import { Search } from 'lucide-react';

export function TransactionFilters({ filters, onFiltersChange }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <label className="relative">
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-fintech-muted" />
        <input
          type="text"
          placeholder="Search category/description"
          value={filters.search}
          onChange={(event) => onFiltersChange({ search: event.target.value })}
          className="w-full rounded-xl border border-fintech-border bg-white py-2 pl-9 pr-3 text-sm text-fintech-ink outline-none ring-sky-500 transition focus:ring-2"
        />
      </label>
      <select
        value={filters.type}
        onChange={(event) => onFiltersChange({ type: event.target.value })}
        className="rounded-xl border border-fintech-border bg-white px-3 py-2 text-sm text-fintech-ink"
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
    </div>
  );
}