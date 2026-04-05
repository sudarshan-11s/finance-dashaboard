import { Landmark, TrendingDown, TrendingUp } from 'lucide-react';
import { currency } from '../utils/formatters';
import { SummaryCard } from './SummaryCard';

export function SummarySection({ totalBalance, monthlyIncome, monthlyExpenses, latestMonthKey }) {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <SummaryCard
        title="Total Balance"
        value={currency.format(totalBalance)}
        icon={<Landmark size={18} />}
        tone="text-sky-600"
      />
      <SummaryCard
        title={`Income (${latestMonthKey || 'N/A'})`}
        value={currency.format(monthlyIncome)}
        icon={<TrendingUp size={18} />}
        tone="text-emerald-600"
      />
      <SummaryCard
        title={`Expenses (${latestMonthKey || 'N/A'})`}
        value={currency.format(monthlyExpenses)}
        icon={<TrendingDown size={18} />}
        tone="text-rose-600"
      />
    </section>
  );
}