import { Pencil, Trash2 } from 'lucide-react';
import { currency } from '../utils/formatters';
import { getSortedTransactionsByDate } from '../utils/finance';

export function TransactionTable({ transactions, userRole, onEdit, onDelete }) {
  const sorted = getSortedTransactionsByDate(transactions, 'desc');

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left">
        <thead>
          <tr className="text-xs uppercase tracking-wide text-fintech-muted">
            <th className="pb-3 pr-3">Date</th>
            <th className="pb-3 pr-3">Category</th>
            <th className="pb-3 pr-3">Description</th>
            <th className="pb-3 pr-3">Type</th>
            <th className="pb-3 pr-3 text-right">Amount</th>
            {userRole === 'Admin' && <th className="pb-3 text-right">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {sorted.map((transaction) => (
            <tr key={transaction.id} className="border-t border-fintech-border text-sm">
              <td className="py-3 pr-3 text-fintech-ink">{transaction.date}</td>
              <td className="py-3 pr-3 font-medium text-fintech-ink">{transaction.category}</td>
              <td className="py-3 pr-3 text-fintech-muted">{transaction.description}</td>
              <td className="py-3 pr-3">
                <span
                  className={`rounded-full px-2 py-1 text-xs font-semibold ${
                    transaction.type === 'income'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-rose-100 text-rose-700'
                  }`}
                >
                  {transaction.type}
                </span>
              </td>
              <td
                className={`py-3 pr-3 text-right font-semibold ${
                  transaction.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {transaction.type === 'income' ? '+' : '-'}
                {currency.format(transaction.amount)}
              </td>
              {userRole === 'Admin' && (
                <td className="py-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      className="rounded-lg p-2 text-fintech-muted transition hover:bg-slate-100 hover:text-fintech-ink"
                      onClick={() => onEdit(transaction)}
                      aria-label={`Edit transaction ${transaction.id}`}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      className="rounded-lg p-2 text-fintech-muted transition hover:bg-rose-50 hover:text-rose-600"
                      onClick={() => onDelete(transaction.id)}
                      aria-label={`Delete transaction ${transaction.id}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}