export type TransactionType = 'income' | 'expense';
export type RecurrenceType = 'weekly' | 'monthly' | null;
export type PeriodFilter = 'month' | '3months' | 'year';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  date: string;
  comment: string;
  isRecurring: boolean;
  recurrenceType: RecurrenceType;
}

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  color: string;
  limit?: number;
}

export interface AppState {
  transactions: Transaction[];
  categories: Category[];
  theme: 'light' | 'dark';
}
