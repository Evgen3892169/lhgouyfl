import type { Transaction, PeriodFilter } from '../types';
import { startOfMonth, endOfMonth, subMonths, isWithinInterval, parseISO } from 'date-fns';

export const filterTransactionsByPeriod = (
  transactions: Transaction[],
  period: PeriodFilter
): Transaction[] => {
  const now = new Date();
  let startDate: Date;
  
  switch (period) {
    case 'month':
      startDate = startOfMonth(now);
      break;
    case '3months':
      startDate = startOfMonth(subMonths(now, 2));
      break;
    case 'year':
      startDate = startOfMonth(subMonths(now, 11));
      break;
    default:
      startDate = startOfMonth(now);
  }
  
  const endDate = endOfMonth(now);
  
  return transactions.filter(transaction => {
    const transactionDate = parseISO(transaction.date);
    return isWithinInterval(transactionDate, { start: startDate, end: endDate });
  });
};

export const getCurrentMonthTransactions = (transactions: Transaction[]): Transaction[] => {
  return filterTransactionsByPeriod(transactions, 'month');
};

export const calculateTotalIncome = (transactions: Transaction[]): number => {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const calculateTotalExpenses = (transactions: Transaction[]): number => {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const calculateBalance = (transactions: Transaction[]): number => {
  return calculateTotalIncome(transactions) - calculateTotalExpenses(transactions);
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const groupTransactionsByCategory = (
  transactions: Transaction[]
): Record<string, number> => {
  return transactions.reduce((acc, transaction) => {
    if (!acc[transaction.category]) {
      acc[transaction.category] = 0;
    }
    acc[transaction.category] += transaction.amount;
    return acc;
  }, {} as Record<string, number>);
};
