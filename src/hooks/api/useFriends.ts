import { useState, useEffect } from 'react';
import { friendsAPI, type User, type FriendRequest } from '../../api';
import { useAuthState } from './useAuthState';

// Hook for friends management
export const useFriends = () => {
  const [friends, setFriends] = useState<User[]>([]);
  const [pendingRequests, setPendingRequests] = useState<FriendRequest[]>([]);
  const [sentRequests, setSentRequests] = useState<FriendRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { isAuthenticated, isLoading: authLoading } = useAuthState();

  // Load friends only when user is authenticated
  useEffect(() => {
    if (isAuthenticated && !authLoading) {
      loadFriends();
      loadPendingRequests();
      loadSentRequests();
    } else if (!isAuthenticated && !authLoading) {
      // Clear data when not authenticated
      setFriends([]);
      setPendingRequests([]);
      setSentRequests([]);
      setIsLoading(false);
    }
  }, [isAuthenticated, authLoading]);

  const loadFriends = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await friendsAPI.getFriends();
      setFriends(data.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const loadPendingRequests = async () => {
    try {
      const data = await friendsAPI.getPendingRequests();
      if (data.success) {
        setPendingRequests(data.data);
      }
    } catch (err: any) {
      console.error('Error loading pending requests:', err);
    }
  };

  const loadSentRequests = async () => {
    try {
      const data = await friendsAPI.getSentRequests();
      if (data.success) {
        setSentRequests(data.data);
      }
    } catch (err: any) {
      console.error('Error loading sent requests:', err);
    }
  };

  const searchUsers = async (query: string): Promise<User[]> => {
    setError(null);
    try {
      const data = await friendsAPI.searchUsers(query);
      return data; // friendsAPI.searchUsers returns User[] directly
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const sendFriendRequest = async (userId: string): Promise<void> => {
    setError(null);
    try {
      await friendsAPI.sendFriendRequest(Number(userId));
      // Refresh sent requests
      await loadSentRequests();
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const acceptFriendRequest = async (requestId: string): Promise<void> => {
    setError(null);
    try {
      await friendsAPI.acceptFriendRequest(Number(requestId));
      // Refresh all friend data
      await Promise.all([loadFriends(), loadPendingRequests()]);
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const rejectFriendRequest = async (requestId: string): Promise<void> => {
    setError(null);
    try {
      // Note: Using acceptFriendRequest with reject action or implement reject endpoint
      console.log('Reject friend request:', requestId);
      setPendingRequests(prev => prev.filter(req => req.id !== Number(requestId)));
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const cancelFriendRequest = async (requestId: string): Promise<void> => {
    setError(null);
    try {
      // Note: Implement cancel endpoint in your backend
      console.log('Cancel friend request:', requestId);
      setSentRequests(prev => prev.filter(req => req.id !== Number(requestId)));
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const removeFriend = async (friendId: string): Promise<void> => {
    setError(null);
    try {
      await friendsAPI.removeFriend(friendId);
      setFriends(prev => prev.filter(friend => friend.id !== friendId));
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const getFriendExpenses = async (friendId: string) => {
    setError(null);
    try {
      const data = await friendsAPI.getSharedExpenses(friendId);
      return data; // friendsAPI.getSharedExpenses returns array directly
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const refreshFriends = async () => {
    await Promise.all([
      loadFriends(),
      loadPendingRequests(),
      loadSentRequests(),
    ]);
  };

  return {
    friends,
    pendingRequests,
    sentRequests,
    isLoading,
    error,
    searchUsers,
    sendFriendRequest,
    acceptFriendRequest,
    rejectFriendRequest,
    cancelFriendRequest,
    removeFriend,
    getFriendExpenses,
    refreshFriends,
  };
};
