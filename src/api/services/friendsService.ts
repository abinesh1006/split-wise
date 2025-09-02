import apiClient from '../apiClientTyped';

// Friends API endpoints
export const friendsAPI = {
  // Send friend request by user ID
  sendFriendRequest: async (friendId: number): Promise<ApiResponse> => {
    return apiClient.post<ApiResponse>('/api/v1/friends/send-request', { friendId });
  },

  // Accept friend request
  acceptFriendRequest: async (requestId: number): Promise<ApiResponse> => {
    return apiClient.post<ApiResponse>(`/api/v1/friends/${requestId}/accept`);
  },

  // Block friend
  blockFriend: async (friendId: number): Promise<ApiResponse> => {
    return apiClient.post<ApiResponse>('/api/v1/friends/block', { friendId });
  },

  // Get my friends
  getFriends: async (): Promise<FriendsResponse> => {
    return apiClient.get<FriendsResponse>('/api/v1/friends/my-friends');
  },

  // Get my pending friend requests (received)
  getPendingRequests: async (): Promise<FriendRequestsResponse> => {
    return apiClient.get<FriendRequestsResponse>('/api/v1/friends/my-pending-requests');
  },

  // Get my sent friend requests
  getSentRequests: async (): Promise<FriendRequestsResponse> => {
    return apiClient.get<FriendRequestsResponse>('/api/v1/friends/my-sent-requests');
  },

  // Note: Search users endpoint not available in your API
  // You might need to implement this or handle it differently
  searchUsers: async (query: string): Promise<User[]> => {
    console.log('Search users not available in API:', query);
    return [];
  },

  // Note: Get shared expenses not available in current API spec
  getSharedExpenses: async (friendId: string): Promise<any[]> => {
    console.log('Shared expenses not available in API:', friendId);
    return [];
  },

  // Note: Remove friend not available in current API spec
  removeFriend: async (friendId: string): Promise<void> => {
    console.log('Remove friend not available in API:', friendId);
  },
};

// Types
export interface User {
  id: string;
  username: string;
  displayName: string;
  email?: string;
  avatarUrl?: string;
  currency: string;
  currencySymbol: string;
  hasSetupPin: boolean;
  createdAt: string;
  lastSeen: string;
}

export interface FriendRequest {
  id: number;
  fromUserId: number;
  toUserId: number;
  fromUsername: string;
  toUsername: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
}

export interface FriendsResponse {
  success: boolean;
  data: User[];
}

export interface FriendRequestsResponse {
  success: boolean;
  data: FriendRequest[];
}
