import React, { useState } from 'react';
import { useAuth } from '../context/NewAuthContext';
import { User } from '../services/userAuthService';
import { 
  UserPlusIcon,
  MagnifyingGlassIcon,
  UserIcon,
  CheckIcon,
  XMarkIcon,
  ExclamationCircleIcon
} from '@heroicons/react/24/outline';

const Friends: React.FC = () => {
  const { 
    friends, 
    friendRequests, 
    searchUsers, 
    sendFriendRequest, 
    acceptFriendRequest,
    refreshFriends
  } = useAuth();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSearch = async (term: string) => {
    if (term.length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const results = await searchUsers(term);
      // Filter out current user and existing friends
      const filteredResults = results.filter(user => 
        user.id !== useAuth().user?.id && 
        !friends.some(friend => friend.id === user.id)
      );
      setSearchResults(filteredResults);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSendFriendRequest = async (username: string) => {
    setIsLoading(true);
    setError('');
    setSuccess('');
    
    try {
      await sendFriendRequest(username);
      setSuccess(`Friend request sent to ${username}!`);
      // Remove from search results
      setSearchResults(prev => prev.filter(user => user.username !== username));
    } catch (error: any) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAcceptRequest = async (requestId: string) => {
    setIsLoading(true);
    try {
      await acceptFriendRequest(requestId);
      setSuccess('Friend request accepted!');
      await refreshFriends();
    } catch (error: any) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const clearMessages = () => {
    setError('');
    setSuccess('');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Friends</h1>
            <p className="text-gray-600">Manage your friend circle</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-colors"
          >
            <UserPlusIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Messages */}
        {(error || success) && (
          <div className={`mb-6 p-4 rounded-2xl ${error ? 'bg-red-50 border border-red-200' : 'bg-green-50 border border-green-200'}`}>
            <p className={`${error ? 'text-red-600' : 'text-green-600'}`}>
              {error || success}
            </p>
            <button
              onClick={clearMessages}
              className="text-sm underline mt-1 opacity-70 hover:opacity-100"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Friend Requests */}
        {friendRequests.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm mb-6 overflow-hidden">
            <div className="p-4 bg-amber-50 border-b">
              <div className="flex items-center space-x-2">
                <ExclamationCircleIcon className="w-5 h-5 text-amber-600" />
                <h2 className="font-semibold text-amber-900">Friend Requests</h2>
              </div>
            </div>
            <div className="divide-y divide-gray-100">
              {friendRequests.map((request) => (
                <div key={request.id} className="p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {getInitials(request.fromUsername)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{request.fromUsername}</p>
                      <p className="text-sm text-gray-600">Wants to be your friend</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleAcceptRequest(request.id)}
                      disabled={isLoading}
                      className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg transition-colors disabled:opacity-50"
                    >
                      <CheckIcon className="w-4 h-4" />
                    </button>
                    <button className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors">
                      <XMarkIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Friends List */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b">
            <h2 className="font-semibold text-gray-900">
              Your Friends ({friends.length})
            </h2>
          </div>
          
          {friends.length === 0 ? (
            <div className="text-center py-12">
              <UserIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No friends yet</h3>
              <p className="text-gray-600 mb-4">Add friends to start splitting expenses together!</p>
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Add Friends
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {friends.map((friend) => (
                <div key={friend.id} className="p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {getInitials(friend.name)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{friend.name}</p>
                      <p className="text-sm text-gray-600">@{friend.username}</p>
                      <p className="text-xs text-gray-500">
                        {friend.isOnline ? (
                          <span className="flex items-center">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                            Online
                          </span>
                        ) : (
                          `Last seen ${friend.lastSeen.toLocaleDateString()}`
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Friend Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold mb-4">Add Friends</h2>
            
            {/* Search */}
            <div className="relative mb-4">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by username..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  handleSearch(e.target.value);
                }}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Search Results */}
            <div className="max-h-60 overflow-y-auto space-y-2">
              {isSearching && (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                  <p className="text-sm text-gray-600 mt-2">Searching...</p>
                </div>
              )}

              {!isSearching && searchTerm.length >= 2 && searchResults.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-600">No users found with username "{searchTerm}"</p>
                </div>
              )}

              {searchResults.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-medium">
                        {getInitials(user.name)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <p className="text-sm text-gray-600">@{user.username}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleSendFriendRequest(user.username)}
                    disabled={isLoading}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm transition-colors disabled:opacity-50"
                  >
                    Add
                  </button>
                </div>
              ))}
            </div>

            {/* Help Text */}
            {searchTerm.length < 2 && (
              <div className="bg-blue-50 rounded-lg p-3 mt-4">
                <p className="text-sm text-blue-800">
                  💡 <strong>Tip:</strong> Type at least 2 characters to search for users by their username.
                </p>
              </div>
            )}

            <div className="flex justify-end pt-4 border-t mt-4">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Friends;
