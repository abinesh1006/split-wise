import React, { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';
import { XMarkIcon, PlusIcon, MagnifyingGlassIcon, CurrencyDollarIcon, Cog6ToothIcon, ShareIcon } from '@heroicons/react/24/outline';

interface GroupDetailModalProps {
  groupId: string;
  isOpen: boolean;
  onClose: () => void;
}

const GroupDetailModal: React.FC<GroupDetailModalProps> = ({ groupId, isOpen, onClose }) => {
  const { state } = useExpense();
  const [activeTab, setActiveTab] = useState<'expenses' | 'members' | 'balances'>('expenses');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');

  const group = state.groups.find(g => g.id === groupId);
  const groupExpenses = state.expenses
    .filter(expense => expense.groupId === groupId)
    .filter(expense => 
      expense.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.category.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      return b.amount - a.amount;
    });

  if (!group) return null;
  if (!isOpen) return null;

  const totalSpent = groupExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const yourShare = totalSpent / group.members.length; // Simplified calculation

  const getMemberInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const categories = [
    { id: 'food', name: 'Food & Drinks', emoji: '🍕', color: 'bg-orange-100' },
    { id: 'transport', name: 'Transport', emoji: '🚗', color: 'bg-blue-100' },
    { id: 'entertainment', name: 'Entertainment', emoji: '🎬', color: 'bg-purple-100' },
    { id: 'shopping', name: 'Shopping', emoji: '🛍️', color: 'bg-pink-100' },
    { id: 'bills', name: 'Bills & Utilities', emoji: '💡', color: 'bg-yellow-100' },
    { id: 'other', name: 'Other', emoji: '📝', color: 'bg-gray-100' },
  ];

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={onClose} className="p-2 -ml-2">
            <XMarkIcon className="h-6 w-6 text-gray-600" />
          </button>
          <div className="flex space-x-2">
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Cog6ToothIcon className="h-6 w-6 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <ShareIcon className="h-6 w-6 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Group Info */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-2xl flex items-center justify-center">
            <span className="text-2xl">👥</span>
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-gray-900">{group.name}</h1>
            {group.description && (
              <p className="text-gray-600 text-sm">{group.description}</p>
            )}
            <p className="text-gray-500 text-sm">{group.members.length} members • {groupExpenses.length} expenses</p>
          </div>
        </div>

        {/* Balance Summary */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-gray-50 p-3 rounded-xl text-center">
            <p className="text-lg font-bold text-gray-900">${totalSpent.toFixed(2)}</p>
            <p className="text-xs text-gray-600">Total spent</p>
          </div>
          <div className="bg-indigo-50 p-3 rounded-xl text-center">
            <p className="text-lg font-bold text-indigo-600">${yourShare.toFixed(2)}</p>
            <p className="text-xs text-indigo-600">Your share</p>
          </div>
          <div className="bg-green-50 p-3 rounded-xl text-center">
            <p className="text-lg font-bold text-green-600">$0.00</p>
            <p className="text-xs text-green-600">You're owed</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 rounded-xl p-1">
          {[
            { id: 'expenses', label: 'Expenses' },
            { id: 'members', label: 'Members' },
            { id: 'balances', label: 'Balances' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'expenses' && (
          <div className="p-6">
            {/* Search and Filter */}
            <div className="flex space-x-3 mb-4">
              <div className="flex-1 relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search expenses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'date' | 'amount')}
                className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="date">Date</option>
                <option value="amount">Amount</option>
              </select>
            </div>

            {/* Expenses List */}
            <div className="space-y-3">
              {groupExpenses.map((expense) => {
                const category = categories.find(cat => cat.id === expense.category) || categories[5];
                return (
                  <div key={expense.id} className="expense-item">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center`}>
                        <span className="text-lg">{category.emoji}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{expense.title}</h3>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <span>{category.name}</span>
                          <span>•</span>
                          <span>{new Date(expense.date).toLocaleDateString()}</span>
                          <span>•</span>
                          <span>Paid by {expense.paidBy.name}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">${expense.amount.toFixed(2)}</p>
                        <p className="text-sm text-gray-600">You paid ${(expense.amount / group.members.length).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                );
              })}

              {groupExpenses.length === 0 && (
                <div className="text-center py-12">
                  <CurrencyDollarIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No expenses yet</h3>
                  <p className="text-gray-500 mb-6">Start adding expenses to track group spending</p>
                  <button className="primary-btn">
                    <PlusIcon className="h-5 w-5 inline mr-2" />
                    Add First Expense
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'members' && (
          <div className="p-6">
            <div className="space-y-3">
              {group.members.map((member) => (
                <div key={member.id} className="expense-item">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="font-semibold text-gray-700">{getMemberInitials(member.name)}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{member.name}</h3>
                        <p className="text-sm text-gray-600">{member.email}</p>
                      </div>
                    </div>
                    {member.id === 'current-user' && (
                      <span className="text-xs font-medium text-indigo-600 bg-indigo-100 px-2 py-1 rounded-full">You</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 secondary-btn">
              <PlusIcon className="h-5 w-5 inline mr-2" />
              Add Member
            </button>
          </div>
        )}

        {activeTab === 'balances' && (
          <div className="p-6">
            <div className="space-y-3">
              {group.members.map((member) => {
                const balance = Math.random() * 100 - 50; // Mock balance
                return (
                  <div key={member.id} className="expense-item">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                          <span className="font-semibold text-gray-700">{getMemberInitials(member.name)}</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{member.name}</h3>
                          <p className="text-sm text-gray-600">
                            {balance > 0 ? 'is owed' : 'owes'} ${Math.abs(balance).toFixed(2)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold text-lg ${balance > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {balance > 0 ? '+' : ''}${balance.toFixed(2)}
                        </p>
                        {Math.abs(balance) > 5 && (
                          <button className="text-sm text-indigo-600 font-medium">Settle up</button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button className="w-full mt-6 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold py-3 rounded-xl">
              Settle All Balances
            </button>
          </div>
        )}
      </div>

      {/* Floating Add Button */}
      {activeTab === 'expenses' && (
        <button className="floating-action-btn">
          <PlusIcon className="h-6 w-6" />
        </button>
      )}
    </div>
  );
};

export default GroupDetailModal;
