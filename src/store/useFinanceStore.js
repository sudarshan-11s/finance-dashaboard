import { create } from 'zustand';
import { seedTransactions } from '../data/transactions';

export const useFinanceStore = create((set) => ({
  transactions: seedTransactions,
  userRole: 'Admin',
  filters: {
    search: '',
    type: 'all'
  },
  setUserRole: (role) => set({ userRole: role }),
  setFilters: (nextFilters) =>
    set((state) => ({
      filters: {
        ...state.filters,
        ...nextFilters
      }
    })),
  addTransaction: (payload) =>
    set((state) => {
      const nextId = Math.max(...state.transactions.map((item) => item.id), 0) + 1;
      return {
        transactions: [{ ...payload, id: nextId }, ...state.transactions]
      };
    }),
  updateTransaction: (id, payload) =>
    set((state) => ({
      transactions: state.transactions.map((item) =>
        item.id === id ? { ...item, ...payload } : item
      )
    })),
  deleteTransaction: (id) =>
    set((state) => ({
      transactions: state.transactions.filter((item) => item.id !== id)
    }))
}));