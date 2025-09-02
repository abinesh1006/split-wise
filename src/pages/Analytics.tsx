import React, { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';
import { 
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';

const Analytics: React.FC = () => {
  const { state } = useExpense();
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  // Calculate analytics data
  const now = new Date();
  const startOfWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfYear = new Date(now.getFullYear(), 0, 1);

  const getStartDate = () => {
    switch (timeRange) {
      case 'week': return startOfWeek;
      case 'month': return startOfMonth;
      case 'year': return startOfYear;
      default: return startOfMonth;
    }
  };

  const filteredExpenses = state.expenses.filter(expense => 
    new Date(expense.date) >= getStartDate()
  );

  const totalSpent = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const avgPerExpense = filteredExpenses.length > 0 ? totalSpent / filteredExpenses.length : 0;

  // Category analysis
  const categorySpending = filteredExpenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {} as Record<string, number>);

  const topCategories = Object.entries(categorySpending)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);

  // Trend analysis
  const previousPeriodExpenses = state.expenses.filter(expense => {
    const expenseDate = new Date(expense.date);
    const currentPeriodStart = getStartDate();
    const periodDuration = now.getTime() - currentPeriodStart.getTime();
    const previousPeriodStart = new Date(currentPeriodStart.getTime() - periodDuration);
    return expenseDate >= previousPeriodStart && expenseDate < currentPeriodStart;
  });

  const previousTotal = previousPeriodExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const trend = totalSpent - previousTotal;
  const trendPercentage = previousTotal > 0 ? ((trend / previousTotal) * 100) : 0;

  const categoryEmojis: Record<string, string> = {
    food: '🍕',
    transport: '🚗',
    entertainment: '🎬',
    shopping: '🛍️',
    bills: '💡',
    healthcare: '🏥',
    travel: '✈️',
    other: '📝'
  };

  return (
    <div className="max-w-md lg:max-w-4xl mx-auto bg-gray-50 min-h-screen">
      {/* Time Range Selector */}
      <div className="bg-white px-6 py-6 shadow-sm">
        <div className="flex space-x-2">
          {(['week', 'month', 'year'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                timeRange === range
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Overview Cards */}
      <div className="px-6 py-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="card p-4">
            <div className="flex items-center space-x-2 mb-2">
              <CurrencyDollarIcon className="h-5 w-5 text-green-600" />
              <span className="text-sm font-medium text-gray-600">Total Spent</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{state.currencySymbol}{totalSpent.toFixed(2)}</p>
            <div className={`flex items-center space-x-1 mt-1 ${trend >= 0 ? 'text-red-600' : 'text-green-600'}`}>
              {trend >= 0 ? 
                <ArrowTrendingUpIcon className="h-4 w-4" /> : 
                <ArrowTrendingDownIcon className="h-4 w-4" />
              }
              <span className="text-xs font-medium">
                {Math.abs(trendPercentage).toFixed(1)}% vs last {timeRange}
              </span>
            </div>
          </div>

          <div className="card p-4">
            <div className="flex items-center space-x-2 mb-2">
              <CalendarIcon className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium text-gray-600">Avg per Expense</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{state.currencySymbol}{avgPerExpense.toFixed(2)}</p>
            <p className="text-xs text-gray-500 mt-1">{filteredExpenses.length} expenses</p>
          </div>
        </div>
      </div>

      {/* Top Categories */}
      <div className="px-6 py-2">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Top Categories</h2>
        <div className="space-y-3">
          {topCategories.map(([category, amount]) => {
            const percentage = totalSpent > 0 ? (amount / totalSpent) * 100 : 0;
            return (
              <div key={category} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{categoryEmojis[category] || '📝'}</span>
                    <span className="font-medium text-gray-900 capitalize">{category}</span>
                  </div>
                  <span className="font-bold text-gray-900">{state.currencySymbol}{amount.toFixed(2)}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">{percentage.toFixed(1)}% of total</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom spacing for navigation */}
      <div className="h-20"></div>
    </div>
  );
};

export default Analytics;
