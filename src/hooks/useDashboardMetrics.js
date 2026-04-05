import { useMemo } from 'react';
import {
  getExpenseBreakdown,
  getFilteredTransactions,
  getInsights,
  getLineChartData,
  getSummaryMetrics
} from '../utils/finance';

export function useDashboardMetrics(transactions, filters) {
  return useMemo(() => {
    const filteredTransactions = getFilteredTransactions(transactions, filters);
    const summary = getSummaryMetrics(transactions);
    const lineData = getLineChartData(transactions);
    const expenseBreakdown = getExpenseBreakdown(transactions);
    const insights = getInsights(transactions, expenseBreakdown);

    return {
      filteredTransactions,
      summary,
      lineData,
      expenseBreakdown,
      insights
    };
  }, [transactions, filters]);
}