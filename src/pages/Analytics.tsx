import { useMemo, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import { TrendingUp, TrendingDown, Award } from 'lucide-react';
import type { Transaction, Category, PeriodFilter } from '../types';
import {
  filterTransactionsByPeriod,
  calculateTotalIncome,
  calculateTotalExpenses,
  groupTransactionsByCategory,
  formatCurrency,
} from '../utils/calculations';
import { format, startOfMonth, eachMonthOfInterval, subMonths } from 'date-fns';

interface AnalyticsProps {
  transactions: Transaction[];
  categories: Category[];
}

export const Analytics = ({ transactions, categories }: AnalyticsProps) => {
  const [period, setPeriod] = useState<PeriodFilter>('month');

  const filteredTransactions = useMemo(
    () => filterTransactionsByPeriod(transactions, period),
    [transactions, period]
  );

  const totalIncome = useMemo(
    () => calculateTotalIncome(filteredTransactions),
    [filteredTransactions]
  );

  const totalExpenses = useMemo(
    () => calculateTotalExpenses(filteredTransactions),
    [filteredTransactions]
  );

  const expensesByCategory = useMemo(() => {
    const expenses = filteredTransactions.filter(t => t.type === 'expense');
    const grouped = groupTransactionsByCategory(expenses);
    
    return Object.entries(grouped)
      .map(([name, value]) => {
        const category = categories.find(c => c.name === name);
        return {
          name,
          value,
          color: category?.color || '#64748b',
        };
      })
      .sort((a, b) => b.value - a.value);
  }, [filteredTransactions, categories]);

  const top3Categories = useMemo(() => expensesByCategory.slice(0, 3), [expensesByCategory]);

  const balanceHistory = useMemo(() => {
    const now = new Date();
    let months: Date[];

    switch (period) {
      case 'month':
        months = [startOfMonth(now)];
        break;
      case '3months':
        months = eachMonthOfInterval({
          start: startOfMonth(subMonths(now, 2)),
          end: now,
        });
        break;
      case 'year':
        months = eachMonthOfInterval({
          start: startOfMonth(subMonths(now, 11)),
          end: now,
        });
        break;
      default:
        months = [startOfMonth(now)];
    }

    let cumulativeBalance = 0;

    return months.map(month => {
      const monthStr = format(month, 'yyyy-MM');
      const monthTransactions = transactions.filter(t => t.date.startsWith(monthStr));
      
      const income = calculateTotalIncome(monthTransactions);
      const expenses = calculateTotalExpenses(monthTransactions);
      cumulativeBalance += income - expenses;

      return {
        month: format(month, 'MMM yyyy'),
        balance: cumulativeBalance,
        income,
        expenses,
      };
    });
  }, [transactions, period]);

  const getCategoryLimit = (categoryName: string): number | undefined => {
    return categories.find(c => c.name === categoryName)?.limit;
  };

  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        fontSize={12}
        fontWeight="bold"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setPeriod('month')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              period === 'month'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            Month
          </button>
          <button
            onClick={() => setPeriod('3months')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              period === '3months'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            3 Months
          </button>
          <button
            onClick={() => setPeriod('year')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              period === 'year'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            Year
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Income</span>
            <div className="p-2 rounded-lg bg-green-600">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-3xl font-bold text-green-600">{formatCurrency(totalIncome)}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Expenses</span>
            <div className="p-2 rounded-lg bg-red-600">
              <TrendingDown className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className="text-3xl font-bold text-red-600">{formatCurrency(totalExpenses)}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Net Savings</span>
            <div className={`p-2 rounded-lg ${totalIncome - totalExpenses >= 0 ? 'bg-green-600' : 'bg-red-600'}`}>
              <Award className="w-5 h-5 text-white" />
            </div>
          </div>
          <p className={`text-3xl font-bold ${totalIncome - totalExpenses >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(totalIncome - totalExpenses)}
          </p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart - Expenses by Category */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Expenses by Category
          </h3>
          {expensesByCategory.length === 0 ? (
            <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
              No expense data available
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expensesByCategory}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={renderCustomizedLabel}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expensesByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => formatCurrency(value as number)}
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Line Chart - Balance Dynamics */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Balance Dynamics
          </h3>
          {balanceHistory.length === 0 ? (
            <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
              No balance data available
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={balanceHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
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
                  dataKey="balance"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="Cumulative Balance"
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Top Categories */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Top 3 Expense Categories
        </h3>
        {top3Categories.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">
            No expense data available
          </p>
        ) : (
          <div className="space-y-4">
            {top3Categories.map((category, index) => {
              const limit = getCategoryLimit(category.name);
              const percentage = limit ? (category.value / limit) * 100 : 0;
              
              return (
                <div key={category.name}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold">
                        {index + 1}
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {category.name}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        {formatCurrency(category.value)}
                      </span>
                      {limit && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          of {formatCurrency(limit)} limit
                        </p>
                      )}
                    </div>
                  </div>
                  {limit && (
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          percentage > 100
                            ? 'bg-red-600'
                            : percentage > 80
                            ? 'bg-yellow-600'
                            : 'bg-green-600'
                        }`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* All Categories Breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          All Expense Categories
        </h3>
        {expensesByCategory.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-400 py-8">
            No expense data available
          </p>
        ) : (
          <div className="space-y-3">
            {expensesByCategory.map(category => {
              const limit = getCategoryLimit(category.name);
              const percentage = totalExpenses > 0 ? (category.value / totalExpenses) * 100 : 0;
              
              return (
                <div
                  key={category.name}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="font-medium text-gray-900 dark:text-white">
                      {category.name}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(category.value)}
                    </span>
                    {limit && (
                      <p className={`text-xs ${category.value > limit ? 'text-red-600' : 'text-gray-500 dark:text-gray-400'}`}>
                        {category.value > limit ? 'Over' : 'of'} {formatCurrency(limit)} limit
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
