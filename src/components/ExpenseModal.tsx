import React, { useState, useEffect, useRef } from 'react';
import { useExpense } from '../context/ExpenseContext';
import { XMarkIcon, CalendarIcon, CameraIcon, UsersIcon, ChevronDownIcon } from '@heroicons/react/24/outline';

interface ExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ExpenseModal: React.FC<ExpenseModalProps> = ({ isOpen, onClose }) => {
  const { state, dispatch } = useExpense();
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'food',
    date: new Date().toISOString().split('T')[0],
    paidBy: 'current-user',
    groupId: '',
    splitType: 'equal' as 'equal' | 'exact' | 'percentage',
    notes: '',
  });

  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [customSplits, setCustomSplits] = useState<{ [key: string]: string }>({});
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const categoryDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target as Node)) {
        setCategoryDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const categories = [
    { id: 'food', name: 'Food & Drinks', emoji: '🍕', color: 'bg-orange-100 text-orange-700' },
    { id: 'transport', name: 'Transport', emoji: '🚗', color: 'bg-blue-100 text-blue-700' },
    { id: 'entertainment', name: 'Entertainment', emoji: '🎬', color: 'bg-purple-100 text-purple-700' },
    { id: 'shopping', name: 'Shopping', emoji: '🛍️', color: 'bg-pink-100 text-pink-700' },
    { id: 'bills', name: 'Bills & Utilities', emoji: '💡', color: 'bg-yellow-100 text-yellow-700' },
    { id: 'healthcare', name: 'Healthcare', emoji: '🏥', color: 'bg-red-100 text-red-700' },
    { id: 'travel', name: 'Travel', emoji: '✈️', color: 'bg-indigo-100 text-indigo-700' },
    { id: 'other', name: 'Other', emoji: '📝', color: 'bg-gray-100 text-gray-700' },
  ];

  const selectedGroup = state.groups.find(g => g.id === formData.groupId);
  const availableMembers = selectedGroup ? selectedGroup.members : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.amount) return;

    const splits = selectedMembers.map(memberId => ({
      userId: memberId,
      amount: formData.splitType === 'exact' 
        ? parseFloat(customSplits[memberId] || '0')
        : parseFloat(formData.amount) / selectedMembers.length,
      percentage: formData.splitType === 'percentage' 
        ? parseFloat(customSplits[memberId] || '0')
        : undefined,
      paid: false,
    }));

    dispatch({
      type: 'ADD_EXPENSE',
      payload: {
        id: Date.now().toString(),
        title: formData.title,
        amount: parseFloat(formData.amount),
        category: formData.category,
        date: new Date(formData.date),
        paidBy: { id: formData.paidBy, name: 'You', email: 'user@example.com' },
        splitBetween: availableMembers.filter(m => selectedMembers.includes(m.id)),
        groupId: formData.groupId || undefined,
        splitType: formData.splitType,
        splits,
        description: formData.notes,
      },
    });

    onClose();
    // Reset form
    setFormData({
      title: '',
      amount: '',
      category: 'food',
      date: new Date().toISOString().split('T')[0],
      paidBy: 'current-user',
      groupId: '',
      splitType: 'equal',
      notes: '',
    });
    setSelectedMembers([]);
    setCustomSplits({});
  };

  const handleMemberToggle = (memberId: string) => {
    setSelectedMembers(prev => 
      prev.includes(memberId) 
        ? prev.filter(id => id !== memberId)
        : [...prev, memberId]
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <button onClick={onClose} className="p-2 -ml-2">
          <XMarkIcon className="h-6 w-6 text-gray-600" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Add Expense</h1>
        <button
          type="submit"
          form="expense-form"
          className="text-indigo-600 font-semibold"
        >
          Save
        </button>
      </div>

      {/* Form */}
      <form id="expense-form" onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
        <div className="p-6 space-y-6">
          {/* Amount */}
          <div className="text-center py-8">
            <div className="relative inline-block">
              <span className="absolute left-0 top-1/2 transform -translate-y-1/2 text-4xl font-light text-gray-400">{state.currencySymbol}</span>
              <input
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="text-5xl font-light text-gray-900 bg-transparent border-none outline-none pl-8 text-center"
                placeholder="0.00"
                required
              />
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="input-field"
              placeholder="What was this expense for?"
              required
            />
            {/* AI Suggestion */}
            {formData.title.length > 3 && (
              <div className="mt-2 p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-200">
                <div className="flex items-start space-x-2">
                  <div className="text-purple-600 text-sm">🤖</div>
                  <div className="text-xs">
                    <span className="text-purple-700 font-medium">AI Suggestion:</span>
                    <span className="text-gray-600 ml-1">
                      Based on "{formData.title}" - Category: {formData.title.toLowerCase().includes('coffee') ? '☕ Food' : 
                      formData.title.toLowerCase().includes('uber') ? '🚗 Transport' : 
                      formData.title.toLowerCase().includes('movie') ? '🎬 Entertainment' : '📝 Other'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <div className="relative" ref={categoryDropdownRef}>
              <button
                type="button"
                onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setCategoryDropdownOpen(!categoryDropdownOpen);
                  }
                }}
                className="w-full flex items-center justify-between px-4 py-3 border border-gray-300 rounded-xl bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors hover:bg-gray-50"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-xl">
                    {categories.find(cat => cat.id === formData.category)?.emoji}
                  </span>
                  <span className="font-medium text-gray-900">
                    {categories.find(cat => cat.id === formData.category)?.name}
                  </span>
                </div>
                <ChevronDownIcon 
                  className={`h-5 w-5 text-gray-400 transition-transform ${categoryDropdownOpen ? 'rotate-180' : ''}`} 
                />
              </button>

              {/* Dropdown Menu */}
              {categoryDropdownOpen && (
                <div className="absolute top-full left-0 right-0 z-10 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => {
                        setFormData({ ...formData, category: category.id });
                        setCategoryDropdownOpen(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors ${
                        formData.category === category.id ? 'bg-indigo-50 border-l-4 border-indigo-500' : ''
                      }`}
                    >
                      <span className="text-xl">{category.emoji}</span>
                      <span className="font-medium text-gray-900">{category.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Date and Paid By */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <div className="relative">
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="input-field pr-10"
                />
                <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Paid by</label>
              <select
                value={formData.paidBy}
                onChange={(e) => setFormData({ ...formData, paidBy: e.target.value })}
                className="input-field"
              >
                <option value="current-user">You</option>
                {availableMembers.map((member) => (
                  <option key={member.id} value={member.id}>{member.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Group Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Group (Optional)</label>
            <select
              value={formData.groupId}
              onChange={(e) => setFormData({ ...formData, groupId: e.target.value })}
              className="input-field"
            >
              <option value="">Personal expense</option>
              {state.groups.map((group) => (
                <option key={group.id} value={group.id}>{group.name}</option>
              ))}
            </select>
          </div>

          {/* Split Details - Only show if group is selected */}
          {formData.groupId && (
            <div className="border border-gray-200 rounded-2xl p-4">
              <div className="flex items-center space-x-2 mb-4">
                <UsersIcon className="h-5 w-5 text-gray-600" />
                <h3 className="font-semibold text-gray-900">Split Details</h3>
              </div>

              {/* Split Type */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {(['equal', 'exact', 'percentage'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, splitType: type })}
                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                      formData.splitType === type
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </button>
                ))}
              </div>

              {/* Members */}
              <div className="space-y-3">
                {availableMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={selectedMembers.includes(member.id)}
                        onChange={() => handleMemberToggle(member.id)}
                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                        <span className="text-indigo-600 font-semibold text-sm">{member.name.charAt(0)}</span>
                      </div>
                      <span className="font-medium text-gray-900">{member.name}</span>
                    </div>
                    
                    {selectedMembers.includes(member.id) && formData.splitType !== 'equal' && (
                      <input
                        type="number"
                        step="0.01"
                        placeholder={formData.splitType === 'exact' ? '0.00' : '0'}
                        value={customSplits[member.id] || ''}
                        onChange={(e) => setCustomSplits({ ...customSplits, [member.id]: e.target.value })}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-sm text-right"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Receipt Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Receipt (Optional)</label>
            <button
              type="button"
              className="w-full border-2 border-dashed border-gray-300 rounded-2xl p-6 hover:border-gray-400 transition-colors"
            >
              <CameraIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600 font-medium">Tap to add receipt</p>
            </button>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="input-field resize-none h-24"
              placeholder="Additional notes about this expense..."
            />
          </div>
        </div>
      </form>
    </div>
  );
};

export default ExpenseModal;
