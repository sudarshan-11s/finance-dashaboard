import { Plus } from 'lucide-react';

export function TopBar({ userRole, onRoleChange, onAddTransaction }) {
  return (
    <header className="rounded-2xl border border-fintech-border bg-fintech-surface p-4 shadow-card md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium text-fintech-muted">Financial Dashboard</p>
          <h1 className="text-2xl font-semibold text-fintech-ink">Portfolio Overview</h1>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <select
            value={userRole}
            onChange={(event) => onRoleChange(event.target.value)}
            className="rounded-xl border border-fintech-border bg-white px-3 py-2 text-sm font-medium text-fintech-ink"
          >
            <option value="Admin">Admin</option>
            <option value="Viewer">Viewer</option>
          </select>
          {userRole === 'Admin' && (
            <button
              onClick={onAddTransaction}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-fintech-accent px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-600"
            >
              <Plus size={16} />
              Add Transaction
            </button>
          )}
        </div>
      </div>
    </header>
  );
}