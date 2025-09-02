import apiClient from '../apiClientTyped';

// Group API endpoints
export const groupAPI = {
  // Create new group
  createGroup: async (groupData: CreateGroupRequest): Promise<GroupResponse> => {
    return apiClient.post<GroupResponse>('/api/v1/groups', groupData);
  },

  // Get my groups
  getGroups: async (): Promise<GroupsResponse> => {
    return apiClient.get<GroupsResponse>('/api/v1/groups/my-groups');
  },

  // Get group members
  getGroupMembers: async (groupId: number): Promise<GroupMembersResponse> => {
    return apiClient.get<GroupMembersResponse>(`/api/v1/groups/${groupId}/members`);
  },

  // Invite user to group
  inviteToGroup: async (groupId: number, inviteeId: number): Promise<ApiResponse> => {
    return apiClient.post<ApiResponse>(`/api/v1/groups/${groupId}/invite`, { inviteeId });
  },

  // Add friend to group
  addFriendToGroup: async (groupId: number, friendId: number): Promise<ApiResponse> => {
    return apiClient.post<ApiResponse>(`/api/v1/groups/${groupId}/add-friend`, { friendId });
  },

  // Accept group invitation
  acceptGroupInvitation: async (inviteToken: string): Promise<ApiResponse> => {
    return apiClient.post<ApiResponse>(`/api/v1/groups/accept-invitation/${inviteToken}`);
  },

  // Get my pending invitations
  getMyPendingInvitations: async (): Promise<GroupInvitationsResponse> => {
    return apiClient.get<GroupInvitationsResponse>('/api/v1/groups/my-pending-invitations');
  },

  // Note: The following endpoints are not available in your API spec
  // You might need to implement these on your backend

  // Get single group by ID (not in API spec - implemented client-side)
  getGroup: async (groupId: number): Promise<GroupResponse> => {
    // This will be handled client-side by finding from all groups
    throw new Error(`Get single group handled client-side via getGroups() for group ${groupId}`);
  },

  // Update group (not in API spec)
  updateGroup: async (groupId: number, updateData: any): Promise<GroupResponse> => {
    console.log('Update group not available in API:', groupId);
    throw new Error('Update group endpoint not available');
  },

  // Delete group (not in API spec)
  deleteGroup: async (groupId: number): Promise<void> => {
    console.log('Delete group not available in API:', groupId);
    throw new Error('Delete group endpoint not available');
  },

  // Remove member from group (not in API spec)
  removeMember: async (groupId: number, userId: string): Promise<GroupResponse> => {
    console.log('Remove member not available in API:', groupId, userId);
    throw new Error('Remove member endpoint not available');
  },

  // Leave group (not in API spec)
  leaveGroup: async (groupId: number): Promise<void> => {
    console.log('Leave group not available in API:', groupId);
    throw new Error('Leave group endpoint not available');
  },

  // Get group expenses (implemented via expense controller)
  getGroupExpenses: async (groupId: number): Promise<ExpensesResponse> => {
    return apiClient.get<ExpensesResponse>(`/api/v1/expenses/group/${groupId}`);
  },

  // Get group statistics (not in current API spec)
  getGroupStats: async (groupId: number): Promise<any> => {
    console.log('Group stats not available in API:', groupId);
    throw new Error('Group stats endpoint not available');
  },
};

// Types
export interface CreateGroupRequest {
  name: string;  // Backend uses 'name' not 'groupName'
}

export interface Group {
  id: number;
  name: string;  // Backend uses 'name' not 'groupName'
  createdAt: string;
  createdBy: {
    id: number;
    name: string;
  };
  members?: GroupMember[];
}

export interface GroupMember {
  userId: number;
  username: string;
  displayName: string;
  avatarUrl?: string;
  joinedAt: string;
  role: 'admin' | 'member';
}

export interface GroupInvitation {
  id: number;
  groupId: number;
  groupName: string;
  invitedBy: number;
  invitedByUsername: string;
  inviteeId: number;
  inviteeUsername: string;
  inviteToken: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
}

export interface GroupResponse {
  success: boolean;
  data: Group;
}

export interface GroupsResponse {
  success: boolean;
  groups: Group[];  // Backend uses 'groups' not 'data'
}

export interface GroupMembersResponse {
  success: boolean;
  data: GroupMember[];
}

export interface GroupInvitationsResponse {
  success: boolean;
  data: GroupInvitation[];
}

export interface ExpensesResponse {
  success: boolean;
  data: any[]; // Define proper expense type based on your needs
}

export interface GroupStats {
  totalExpenses: number;
  totalAmount: number;
  memberBalances: Array<{
    userId: string;
    username: string;
    balance: number;
  }>;
  categoryBreakdown: Record<string, number>;
  recentActivity: Array<{
    type: 'expense_added' | 'expense_settled' | 'member_joined' | 'member_left';
    description: string;
    timestamp: string;
    userId: string;
    username: string;
  }>;
}
