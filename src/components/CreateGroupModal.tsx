import React, { useState } from 'react';
import { useGroups } from '../hooks';
import { XMarkIcon, UserPlusIcon } from '@heroicons/react/24/outline';

interface CreateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CreateGroupModal: React.FC<CreateGroupModalProps> = ({ isOpen, onClose }) => {
  const { createGroup, isLoading } = useGroups();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    currency: 'USD',
    isPrivate: false,
  });
  const [memberEmails, setMemberEmails] = useState(['']);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    try {
      // API expects 'name' field according to actual backend response
      await createGroup({
        name: formData.name,
      });
      
      // Reset form
      setFormData({ name: '', description: '', currency: 'USD', isPrivate: false });
      setMemberEmails(['']);
      onClose();
    } catch (error) {
      console.error('Failed to create group:', error);
      // You can add toast notification here
    }
  };

  const addMemberField = () => {
    setMemberEmails([...memberEmails, '']);
  };

  const updateMemberEmail = (index: number, email: string) => {
    const updated = [...memberEmails];
    updated[index] = email;
    setMemberEmails(updated);
  };

  const removeMemberField = (index: number) => {
    if (memberEmails.length > 1) {
      setMemberEmails(memberEmails.filter((_, i) => i !== index));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-0 w-full max-w-md max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Create Group</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <XMarkIcon className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          {/* Group Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Group Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-field"
              placeholder="e.g. Trip to Europe, Roommates, Office Lunch"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-field resize-none h-20"
              placeholder="What's this group for?"
            />
          </div>

          {/* Currency */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
            <select
              value={formData.currency}
              onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
              className="input-field"
            >
              <option value="USD">$ USD</option>
              <option value="EUR">€ EUR</option>
              <option value="GBP">£ GBP</option>
              <option value="INR">₹ INR</option>
              <option value="CAD">C$ CAD</option>
              <option value="AUD">A$ AUD</option>
            </select>
          </div>

          {/* Privacy Setting */}
          <div>
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isPrivate}
                onChange={(e) => setFormData({ ...formData, isPrivate: e.target.checked })}
                className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <div>
                <span className="text-sm font-medium text-gray-700">Private Group</span>
                <p className="text-xs text-gray-500">Only invited members can see and join this group</p>
              </div>
            </label>
          </div>

          {/* Members */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-gray-700">Add Members</label>
              <span className="text-xs text-gray-500">{memberEmails.filter(e => e.trim()).length + 1} member{memberEmails.filter(e => e.trim()).length === 0 ? '' : 's'}</span>
            </div>
            
            {/* Current User */}
            <div className="flex items-center space-x-3 p-3 bg-indigo-50 rounded-xl mb-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">Y</span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-900">You</p>
                <p className="text-sm text-gray-600">user@example.com</p>
              </div>
              <span className="text-xs font-medium text-indigo-600 bg-indigo-100 px-2 py-1 rounded-full">Admin</span>
            </div>

            {/* Member Email Fields */}
            <div className="space-y-3">
              {memberEmails.map((email, index) => (
                <div key={index} className="flex space-x-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => updateMemberEmail(index, e.target.value)}
                    className="flex-1 input-field"
                    placeholder="friend@example.com"
                  />
                  {memberEmails.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeMemberField(index)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
              
              <button
                type="button"
                onClick={addMemberField}
                className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-gray-400 hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
              >
                <UserPlusIcon className="h-5 w-5" />
                <span>Add another member</span>
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading || !formData.name.trim()}
            className="w-full primary-btn disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Creating Group...' : 'Create Group'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateGroupModal;
