import React, { useState } from 'react';
import { useGroups } from '../hooks';
import { 
  PlusIcon, 
  MagnifyingGlassIcon,
  UserGroupIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';
import CreateGroupModal from '../components/CreateGroupModal';
import GroupDetailModal from '../components/GroupDetailModal';

const Groups: React.FC = () => {
  const { groups, isLoading, error } = useGroups();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'members' | 'balance'>('name');

  const handleGroupClick = (group: any) => {
    setSelectedGroup(group);
    setShowDetailModal(true);
  };

  if (isLoading) {
    return (
      <div className="max-w-md lg:max-w-4xl mx-auto bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading groups...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md lg:max-w-4xl mx-auto bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error loading groups: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const filteredGroups = groups.filter(group =>
    group.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedGroups = [...filteredGroups].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'members':
        return b.members.length - a.members.length;
      case 'balance':
        return b.totalAmount - a.totalAmount;
      default:
        return 0;
    }
  });

  const calculateGroupBalance = (group: any) => {
    return group.totalAmount || 0;
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const colors = [
    'bg-blue-500',
    'bg-green-500', 
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-orange-500',
    'bg-red-500',
    'bg-teal-500'
  ];

  return (
    <div className="max-w-md lg:max-w-4xl mx-auto bg-gray-50 min-h-screen">
      {/* Controls */}
      <div className="bg-white px-6 py-6 shadow-sm">
        {/* Create Group Button */}
        <div className="flex justify-between items-center mb-4">
          <p className="text-gray-600 text-sm">
            {groups.length} groups • Manage your splits
          </p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <PlusIcon className="h-5 w-5" />
            <span>New Group</span>
          </button>
        </div>

        {/* Search and Sort */}
        <div className="space-y-4">
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search groups..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <div className="flex space-x-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="name">Sort by Name</option>
              <option value="members">Sort by Members</option>
              <option value="balance">Sort by Balance</option>
            </select>
          </div>
        </div>
      </div>

      {/* Groups List */}
      <div className="px-6 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {sortedGroups.length > 0 ? (
            sortedGroups.map((group, index) => {
              const balance = calculateGroupBalance(group.id);
              const colorClass = colors[index % colors.length];
              
              return (
                <div
                  key={group.id}
                  onClick={() => handleGroupClick(group)}
                  className="group-card cursor-pointer"
                >
                  <div className="flex items-start space-x-4">
                    {/* Group Avatar */}
                    <div className={`w-12 h-12 ${colorClass} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white font-bold text-sm">
                        {getInitials(group.name)}
                      </span>
                    </div>
                    
                    {/* Group Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate mb-1">{group.name}</h3>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-600 mb-2">
                        <div className="flex items-center space-x-1">
                          <UserGroupIcon className="h-4 w-4" />
                          <span>{group.members.length} members</span>
                        </div>
                        {balance > 0 && (
                          <span className="text-green-600 font-medium">
                            {group.currencySymbol || '$'}{balance.toFixed(2)} spent
                          </span>
                        )}
                      </div>
                      
                      {/* Member Avatars */}
                      <div className="flex -space-x-2">
                        {group.members.slice(0, 4).map((member: any, memberIndex: number) => (
                          <div
                            key={memberIndex}
                            className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center text-xs font-medium text-gray-700 border-2 border-white"
                          >
                            {getInitials(member.name)}
                          </div>
                        ))}
                        {group.members.length > 4 && (
                          <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs font-medium text-gray-500 border-2 border-white">
                            +{group.members.length - 4}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Action Button */}
                    <div className="flex-shrink-0">
                      <ChevronRightIcon className="h-5 w-5 text-gray-400" />
                    </div>
                  </div>
                </div>
              );
            })
        ) : (
          <div className="text-center py-12">
            {searchTerm ? (
              <div>
                <MagnifyingGlassIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No groups found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your search term</p>
                <button
                  onClick={() => setSearchTerm('')}
                  className="text-indigo-600 font-medium"
                >
                  Clear search
                </button>
              </div>
            ) : (
              <div>
                <div className="text-6xl mb-4">👥</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No groups yet</h3>
                <p className="text-gray-500 mb-6">Create your first group to start splitting expenses</p>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl shadow-sm active:scale-95 transform transition-all duration-200"
                >
                  Create First Group
                </button>
              </div>
            )}
          </div>
        )}
        </div>
      </div>

      {/* Quick Stats */}
      {groups.length > 0 && (
        <div className="px-6 py-4">
          <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Quick Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-2xl font-bold text-gray-900">{groups.length}</p>
                <p className="text-sm text-gray-600">Total Groups</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  {groups.reduce((sum: number, group: any) => sum + group.members.length, 0)}
                </p>
                <p className="text-sm text-gray-600">Total Members</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setShowCreateModal(true)}
        className="fixed bottom-24 right-4 w-14 h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-lg flex items-center justify-center active:scale-95 transition-all z-40"
      >
        <PlusIcon className="h-6 w-6" />
      </button>

      {/* Modals */}
      <CreateGroupModal 
        isOpen={showCreateModal} 
        onClose={() => setShowCreateModal(false)} 
      />
      
      {selectedGroup && (
        <GroupDetailModal 
          isOpen={showDetailModal} 
          onClose={() => setShowDetailModal(false)} 
          groupId={selectedGroup.id}
        />
      )}

      {/* Bottom spacing for navigation */}
      <div className="h-20"></div>
    </div>
  );
};

export default Groups;
