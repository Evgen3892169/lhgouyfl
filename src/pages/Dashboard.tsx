import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Plus } from 'lucide-react';
import type { Transaction } from '../types';
import {
  getCurrentMonthTransactions,
  calculateTotalIncome,
  calculateTotalExpenses,
  calculateBalance,
  formatCurrency,
} from '../utils/calculations';
import { format, parseISO, startOfMonth, eachDayOfInterval, endOfMonth } from 'date-fns';

interface DashboardProps {
  transactions: Transaction[];
  onNavigate: (page: string) => void;
}

export const Dashboard = ({ transactions, onNavigate }: DashboardProps) => {
  const currentMonthTransactions = useMemo(
    () => getCurrentMonthTransactions(transactions),
    [transactions]
  );

  const totalIncome = useMemo(
    () => calculateTotalIncome(currentMonthTransactions),
    [currentMonthTransactions]
  );

  const totalExpenses = useMemo(
    () => calculateTotalExpenses(currentMonthTransactions),
    [currentMonthTransactions]
  );

  const balance = useMemo(
    () => calculateBalance(currentMonthTransactions),
    [currentMonthTransactions]
  );

  const chartData = useMemo(() => {
    const now = new Date();
    const start = startOfMonth(now);
    const end = endOfMonth(now);
    const days = eachDayOfInterval({ start, end });

    return days.map(day => {
      const dayStr = format(day, 'yyyy-MM-dd');
      const dayTransactions = currentMonthTransactions.filter(
        t => t.date.startsWith(dayStr)
      );
      
      const income = calculateTotalIncome(dayTransactions);
      const expenses = calculateTotalExpenses(dayTransactions);

      return {
        date: format(day, 'MMM dd'),
        income,
        expenses,
      };
    });
  }, [currentMonthTransactions]);

  const MetricCard = ({
    title,
    amount,
    icon: Icon,
    color,
    trend,
  }: {
    title: string;
    amount: number;
    icon: any;
    color: string;
    trend?: 'up' | 'down';
  }) => (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</span>
        <div className={`p-2 rounded-lg ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(amount)}
          </p>
        </div>
        {trend && (
          <div className={`flex items-center ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h2>
        <button
          onClick={() => onNavigate('budget')}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Transaction</span>
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Current Balance</span>
            <div className={`p-2 rounded-lg ${balance >= 0 ? 'bg-green-600' : 'bg-red-600'}`}>
              <DollarSign className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className={`text-4xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(balance)}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {format(new Date(), 'MMMM yyyy')}
          </p>
        </div>

        <MetricCard
          title="Monthly Income"
          amount={totalIncome}
          icon={TrendingUp}
          color="bg-green-600"
          trend="up"
        />

        <MetricCard
          title="Monthly Expenses"
          amount={totalExpenses}
          icon={TrendingDown}
          color="bg-red-600"
          trend="down"
        />
      </div>

      {/* Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Income vs Expenses - {format(new Date(), 'MMMM yyyy')}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
            <XAxis dataKey="date" stroke="#9ca3af" fontSize={12} />
            <YAxis stroke="#9ca3af" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                borderRadius: '8px',
                color: '#fff',
              }}
              formatter={(value) => formatCurrency(value as number)}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="income"
              stroke="#10b981"
              strokeWidth={2}
              name="Income"
            />
            <Line
              type="monotone"
              dataKey="expenses"
              stroke="#ef4444"
              strokeWidth={2}
              name="Expenses"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Transactions</h3>
          <button
            onClick={() => onNavigate('budget')}
            className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            View All
          </button>
        </div>
        {currentMonthTransactions.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">
            No transactions yet. Add your first transaction to get started!
          </p>
        ) : (
          <div className="space-y-3">
            {currentMonthTransactions.slice(-5).reverse().map(transaction => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900 dark:text-white">{transaction.category}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {format(parseISO(transaction.date), 'MMM dd, yyyy')}
                  </p>
                </div>
                <span
                  className={`text-lg font-semibold ${
                    transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {transaction.type === 'income' ? '+' : '-'}
                  {formatCurrency(transaction.amount)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
