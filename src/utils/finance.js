import { currency, formatShortDate } from './formatters';

export function getFilteredTransactions(transactions, filters) {
  const searchValue = filters.search.trim().toLowerCase();

  return transactions.filter((transaction) => {
    const matchesType = filters.type === 'all' || transaction.type === filters.type;
    const matchesSearch =
      !searchValue ||
      transaction.category.toLowerCase().includes(searchValue) ||
      transaction.description.toLowerCase().includes(searchValue);

    return matchesType && matchesSearch;
  });
}

export function getSortedTransactionsByDate(transactions, direction = 'asc') {
  const multiplier = direction === 'desc' ? -1 : 1;
  return [...transactions].sort((a, b) => (new Date(a.date) - new Date(b.date)) * multiplier);
}

export function getSummaryMetrics(transactions) {
  const totalBalance = transactions.reduce(
    (sum, item) => sum + (item.type === 'income' ? item.amount : -item.amount),
    0
  );

  const monthKeys = transactions.map((item) => item.date.slice(0, 7));
  const latestMonthKey = monthKeys.sort().at(-1);

  const latestMonthTransactions = transactions.filter((item) => item.date.startsWith(latestMonthKey));
  const monthlyIncome = latestMonthTransactions
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + item.amount, 0);
  const monthlyExpenses = latestMonthTransactions
    .filter((item) => item.type === 'expense')
    .reduce((sum, item) => sum + item.amount, 0);

  return {
    totalBalance,
    monthlyIncome,
    monthlyExpenses,
    latestMonthKey
  };
}

export function getLineChartData(transactions) {
  const ascending = getSortedTransactionsByDate(transactions, 'asc');
  let runningBalance = 0;

  return ascending.map((item) => {
    runningBalance += item.type === 'income' ? item.amount : -item.amount;
    return {
      date: formatShortDate(item.date),
      balance: runningBalance
    };
  });
}

export function getExpenseBreakdown(transactions) {
  const grouped = transactions
    .filter((item) => item.type === 'expense')
    .reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount;
      return acc;
    }, {});

  return Object.entries(grouped).map(([name, value]) => ({ name, value }));
}

export function getInsights(transactions, expenseBreakdown) {
  if (expenseBreakdown.length === 0) {
    return {
      bigSpender: 'No expenses yet',
      budgetHealth: 'Add expenses across months to calculate budget trends.'
    };
  }

  const highestExpense = [...expenseBreakdown].sort((a, b) => b.value - a.value)[0];

  const monthTotals = transactions
    .filter((item) => item.type === 'expense')
    .reduce((acc, item) => {
      const month = item.date.slice(0, 7);
      acc[month] = (acc[month] || 0) + item.amount;
      return acc;
    }, {});

  const orderedMonths = Object.keys(monthTotals).sort();
  const currentMonth = orderedMonths.at(-1);
  const previousMonth = orderedMonths.at(-2);

  if (!currentMonth || !previousMonth) {
    return {
      bigSpender: `${highestExpense.name} (${currency.format(highestExpense.value)})`,
      budgetHealth: 'Need at least two months of expenses to compare budget health.'
    };
  }

  const current = monthTotals[currentMonth];
  const previous = monthTotals[previousMonth];

  if (previous === 0) {
    return {
      bigSpender: `${highestExpense.name} (${currency.format(highestExpense.value)})`,
      budgetHealth: 'Previous month had no expenses, so trend could not be calculated.'
    };
  }

  const change = ((current - previous) / previous) * 100;
  const abs = Math.abs(change).toFixed(1);

  const budgetHealth =
    change < 0
      ? `You spent ${abs}% less than last month.`
      : change > 0
        ? `You spent ${abs}% more than last month.`
        : 'Your spending is identical to last month.';

  return {
    bigSpender: `${highestExpense.name} (${currency.format(highestExpense.value)})`,
    budgetHealth
  };
}