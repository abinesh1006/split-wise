import React, { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';
import { PlusIcon, ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/outline';
import ExpenseModal from '../components/ExpenseModal';

const Dashboard: React.FC = () => {
  const { state } = useExpense();
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  
  const totalExpenses = state.expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const totalGroups = state.groups.length;
  
  // Calculate today's spending
  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todaysExpenses = state.expenses.filter(expense => {
    const expenseDate = new Date(expense.date);
    return expenseDate >= todayStart;
  });
  const todaySpending = todaysExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  // Calculate this month's spending
  const thisMonthExpenses = state.expenses.filter(expense => {
    const expenseDate = new Date(expense.date);
    return expenseDate.getMonth() === today.getMonth() && 
           expenseDate.getFullYear() === today.getFullYear();
  });
  const thisMonthSpending = thisMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  // Mock data for balances - in real app this would be calculated
  const youOwe = 245.50;
  const youAreLent = 180.25;
  const netBalance = youAreLent - youOwe;

  const recentActivity = [
    { id: 1, type: 'expense', description: 'You added "Dinner at Pizza Place"', amount: 45.60, time: '2 hours ago' },
    { id: 2, type: 'settle', description: 'John paid you back', amount: 23.50, time: '1 day ago' },
    { id: 3, type: 'reminder', description: 'Sarah owes you for lunch', amount: 15.75, time: '2 days ago' },
    { id: 4, type: 'expense', description: 'Added to "Trip to Europe"', amount: 120.00, time: '3 days ago' },
  ];

  return (
    <div className="max-w-md lg:max-w-4xl mx-auto bg-gray-50 min-h-screen">
      {/* Balance Overview */}
      <div className="bg-white px-6 py-6 shadow-sm">
        {/* Balance Cards - Better alignment for large numbers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          <div className="bg-gradient-to-r from-red-50 to-red-100 p-4 rounded-2xl border border-red-200">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-red-600 text-sm font-medium">You owe</p>
                <p className="text-xl md:text-2xl font-bold text-red-700 truncate">{state.currencySymbol}{youOwe.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              </div>
              <div className="flex-shrink-0 ml-3">
                <ArrowUpIcon className="h-8 w-8 text-red-500" />
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-2xl border border-green-200">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-green-600 text-sm font-medium">You are lent</p>
                <p className="text-xl md:text-2xl font-bold text-green-700 truncate">{state.currencySymbol}{youAreLent.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
              </div>
              <div className="flex-shrink-0 ml-3">
                <ArrowDownIcon className="h-8 w-8 text-green-500" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 p-4 rounded-2xl border border-indigo-200">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-indigo-600 text-sm font-medium">Net Balance</p>
                <p className={`text-xl md:text-2xl font-bold truncate ${netBalance >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                  {netBalance >= 0 ? '+' : ''}{state.currencySymbol}{Math.abs(netBalance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div className="flex-shrink-0 ml-3 text-indigo-500 text-2xl">💰</div>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Stats - Today & This Month */}
      <div className="px-6 py-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="card p-3">
            <p className="text-lg md:text-xl font-bold text-gray-900">{state.currencySymbol}{todaySpending.toFixed(2)}</p>
            <p className="text-gray-600 text-xs">Today</p>
          </div>
          <div className="card p-3">
            <p className="text-lg md:text-xl font-bold text-gray-900">{state.currencySymbol}{thisMonthSpending.toFixed(2)}</p>
            <p className="text-gray-600 text-xs">This Month</p>
          </div>
          <div className="card p-3">
            <p className="text-lg md:text-xl font-bold text-gray-900">{totalGroups}</p>
            <p className="text-gray-600 text-xs">Active Groups</p>
          </div>
          <div className="card p-3">
            <p className="text-lg md:text-xl font-bold text-gray-900">{state.currencySymbol}{totalExpenses.toFixed(0)}</p>
            <p className="text-gray-600 text-xs">Total Spent</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-6 py-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>
          <button className="text-indigo-600 text-sm font-medium">View All</button>
        </div>
        
        <div className="space-y-3">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="expense-item">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.type === 'expense' ? 'bg-blue-100' : 
                    activity.type === 'settle' ? 'bg-green-100' : 'bg-yellow-100'
                  }`}>
                    <span className="text-sm">
                      {activity.type === 'expense' ? '💳' : 
                       activity.type === 'settle' ? '✅' : '⏰'}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium text-sm">{activity.description}</p>
                    <p className="text-gray-500 text-xs">{activity.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-gray-900 font-semibold">{state.currencySymbol}{activity.amount.toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Settle Up Button */}
      <div className="px-6 py-4">
        <button className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold py-4 rounded-2xl shadow-lg active:scale-95 transition-transform">
          Settle Up
        </button>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => setShowExpenseModal(true)}
        className="floating-action-btn"
      >
        <PlusIcon className="h-6 w-6" />
      </button>

      <ExpenseModal 
        isOpen={showExpenseModal} 
        onClose={() => setShowExpenseModal(false)} 
      />
    </div>
  );
};

export default Dashboard;
