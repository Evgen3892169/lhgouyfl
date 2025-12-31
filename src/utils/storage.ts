import type { AppState, Category } from '../types';

const STORAGE_KEY = 'budget_app_state';

const defaultCategories: Category[] = [
  // Income categories
  { id: 'cat-1', name: 'Salary', type: 'income', color: '#10b981' },
  { id: 'cat-2', name: 'Freelance', type: 'income', color: '#3b82f6' },
  { id: 'cat-3', name: 'Investments', type: 'income', color: '#8b5cf6' },
  { id: 'cat-4', name: 'Other Income', type: 'income', color: '#06b6d4' },
  
  // Expense categories
  { id: 'cat-5', name: 'Food & Dining', type: 'expense', color: '#ef4444', limit: 500 },
  { id: 'cat-6', name: 'Transportation', type: 'expense', color: '#f59e0b', limit: 300 },
  { id: 'cat-7', name: 'Housing', type: 'expense', color: '#84cc16', limit: 1000 },
  { id: 'cat-8', name: 'Utilities', type: 'expense', color: '#14b8a6', limit: 200 },
  { id: 'cat-9', name: 'Entertainment', type: 'expense', color: '#6366f1', limit: 200 },
  { id: 'cat-10', name: 'Shopping', type: 'expense', color: '#ec4899', limit: 300 },
  { id: 'cat-11', name: 'Healthcare', type: 'expense', color: '#f43f5e', limit: 200 },
  { id: 'cat-12', name: 'Education', type: 'expense', color: '#a855f7', limit: 150 },
  { id: 'cat-13', name: 'Other Expenses', type: 'expense', color: '#64748b' },
];

const defaultState: AppState = {
  transactions: [],
  categories: defaultCategories,
  theme: 'light',
};

export const loadState = (): AppState => {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (serializedState === null) {
      return defaultState;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.error('Error loading state:', err);
    return defaultState;
  }
};

export const saveState = (state: AppState): void => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serializedState);
  } catch (err) {
    console.error('Error saving state:', err);
  }
};

export const clearState = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Error clearing state:', err);
  }
};
