import { useState } from 'react';

export function TransactionModal({ mode, initialValues, onCancel, onSave }) {
  const [form, setForm] = useState({
    ...initialValues,
    amount: String(initialValues.amount ?? '')
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.date || !form.category.trim() || !form.description.trim() || Number(form.amount) <= 0) {
      return;
    }

    onSave({
      ...form,
      category: form.category.trim(),
      description: form.description.trim()
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl border border-fintech-border bg-white p-5 shadow-xl">
        <h3 className="mb-4 text-lg font-semibold text-fintech-ink">
          {mode === 'edit' ? 'Edit Transaction' : 'Add Transaction'}
        </h3>

        <div className="grid grid-cols-1 gap-3">
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="rounded-xl border border-fintech-border px-3 py-2 text-sm"
            required
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            className="rounded-xl border border-fintech-border px-3 py-2 text-sm"
            required
          />
          <input
            type="text"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="rounded-xl border border-fintech-border px-3 py-2 text-sm"
            required
          />
          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            className="rounded-xl border border-fintech-border px-3 py-2 text-sm"
            min="1"
            required
          />
          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="rounded-xl border border-fintech-border px-3 py-2 text-sm"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-fintech-border px-4 py-2 text-sm font-medium text-fintech-muted"
          >
            Cancel
          </button>
          <button type="submit" className="rounded-xl bg-fintech-accent px-4 py-2 text-sm font-semibold text-white">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}