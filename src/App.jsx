import { useState } from 'react';
import { EmptyTransactionsState } from './components/EmptyTransactionsState';
import { InsightsPanel } from './components/InsightsPanel';
import { SummarySection } from './components/SummarySection';
import { TransactionFilters } from './components/TransactionFilters';
import { TransactionModal } from './components/TransactionModal';
import { TransactionTable } from './components/TransactionTable';
import { BalanceTrendChart } from './components/charts/BalanceTrendChart';
import { SpendingBreakdownChart } from './components/charts/SpendingBreakdownChart';
import { TopBar } from './components/layout/TopBar';
import { useDashboardMetrics } from './hooks/useDashboardMetrics';
import { useFinanceStore } from './store/useFinanceStore';
import { defaultTransactionForm } from './utils/constants';

function App() {
  const {
    transactions,
    userRole,
    filters,
    setUserRole,
    setFilters,
    addTransaction,
    updateTransaction,
    deleteTransaction
  } = useFinanceStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const { filteredTransactions, summary, lineData, expenseBreakdown, insights } = useDashboardMetrics(
    transactions,
    filters
  );

  const handleOpenAdd = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingTransaction(null);
    setIsModalOpen(false);
  };

  const handleSaveTransaction = (formValues) => {
    const payload = {
      ...formValues,
      amount: Number(formValues.amount)
    };

    if (editingTransaction) {
      updateTransaction(editingTransaction.id, payload);
    } else {
      addTransaction(payload);
    }

    handleCloseModal();
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <TopBar userRole={userRole} onRoleChange={setUserRole} onAddTransaction={handleOpenAdd} />

        <SummarySection
          totalBalance={summary.totalBalance}
          monthlyIncome={summary.monthlyIncome}
          monthlyExpenses={summary.monthlyExpenses}
          latestMonthKey={summary.latestMonthKey}
        />

        <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          <BalanceTrendChart data={lineData} />
          <SpendingBreakdownChart data={expenseBreakdown} />
        </section>

        <section className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          <article className="rounded-2xl border border-fintech-border bg-fintech-surface p-4 shadow-card xl:col-span-2">
            <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <h2 className="text-lg font-semibold text-fintech-ink">Transactions</h2>
              <TransactionFilters filters={filters} onFiltersChange={setFilters} />
            </div>

            {filteredTransactions.length === 0 ? (
              <EmptyTransactionsState />
            ) : (
              <TransactionTable
                transactions={filteredTransactions}
                userRole={userRole}
                onEdit={handleOpenEdit}
                onDelete={deleteTransaction}
              />
            )}
          </article>

          <InsightsPanel insights={insights} />
        </section>
      </div>

      {isModalOpen && (
        <TransactionModal
          mode={editingTransaction ? 'edit' : 'add'}
          initialValues={editingTransaction || defaultTransactionForm}
          onCancel={handleCloseModal}
          onSave={handleSaveTransaction}
        />
      )}
    </div>
  );
}

export default App;