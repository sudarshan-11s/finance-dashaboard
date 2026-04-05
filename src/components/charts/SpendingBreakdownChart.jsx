import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { pieColors } from '../../utils/constants';
import { currency } from '../../utils/formatters';

export function SpendingBreakdownChart({ data }) {
  return (
    <article className="rounded-2xl border border-fintech-border bg-fintech-surface p-4 shadow-card">
      <h2 className="mb-4 text-lg font-semibold text-fintech-ink">Spending Breakdown</h2>
      <div className="h-72 w-full">
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={52} outerRadius={88} paddingAngle={3}>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => currency.format(value)} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}