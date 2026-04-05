import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { currency } from '../../utils/formatters';

export function BalanceTrendChart({ data }) {
  return (
    <article className="rounded-2xl border border-fintech-border bg-fintech-surface p-4 shadow-card xl:col-span-2">
      <h2 className="mb-4 text-lg font-semibold text-fintech-ink">Balance Trend</h2>
      <div className="h-72 w-full">
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="date" stroke="#64748b" />
            <YAxis stroke="#64748b" tickFormatter={(value) => `$${value}`} />
            <Tooltip formatter={(value) => currency.format(value)} />
            <Line type="monotone" dataKey="balance" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 2 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}