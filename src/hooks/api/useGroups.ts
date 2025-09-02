import { useState, useEffect } from 'react';
import { groupAPI, type Group, type CreateGroupRequest, type GroupStats } from '../../api';
import { useAuthState } from './useAuthState';

// Hook for groups management
export const useGroups = () => {
  const [groups, setGroups] = useState<Group[]>([]);
  const [currentGroup, setCurrentGroup] = useState<Group | null>(null);
  const [groupStats, setGroupStats] = useState<GroupStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { isAuthenticated, isLoading: authLoading } = useAuthState();

  // Load groups only when user is authenticated
  useEffect(() => {
    if (isAuthenticated && !authLoading) {
      loadGroups();
    } else if (!isAuthenticated && !authLoading) {
      // Clear data when not authenticated
      setGroups([]);
      setCurrentGroup(null);
      setGroupStats(null);
      setIsLoading(false);
    }
  }, [isAuthenticated, authLoading]);

  const loadGroups = async () => {
    setIsLoading(true);
    setError(null);
    try {
      console.log('Loading groups...');
      const data = await groupAPI.getGroups();
      console.log('Groups response:', data);
      
      if (data.success && data.groups) {
        setGroups(data.groups);  // Backend uses 'groups' not 'data'
      } else {
        setGroups([]); // Ensure groups is always an array
      }
    } catch (err: any) {
      console.error('Error loading groups:', err);
      setError(err.message);
      setGroups([]); // Ensure groups is always an array even on error
    } finally {
      setIsLoading(false);
    }
  };

  const loadGroupById = async (groupId: number) => {
    setError(null);
    try {
      // Since API doesn't have get single group endpoint, find from existing groups
      if (groups) {
        const group = groups.find(g => g.id === groupId);
        if (group) {
          return group;
        }
      }
      // If not found in current groups, fetch all groups first
      const allGroupsData = await groupAPI.getGroups();
      const group = allGroupsData.groups.find(g => g.id === groupId);  // Backend uses 'groups' not 'data'
      if (!group) {
        throw new Error('Group not found');
      }
      return group;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const loadGroupStats = async (groupId: number) => {
    setError(null);
    try {
      // Group stats endpoint not available in API - return mock data or empty
      console.log('Group stats not available in API:', groupId);
      const mockStats = {
        totalExpenses: 0,
        totalAmount: 0,
        memberBalances: [],
        categoryBreakdown: {},
        recentActivity: []
      };
      setGroupStats(mockStats);
      return mockStats;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const createGroup = async (groupData: CreateGroupRequest): Promise<Group> => {
    setError(null);
    try {
      console.log('Creating group with data:', groupData);
      const newGroup = await groupAPI.createGroup(groupData);
      console.log('Create group response:', newGroup);
      
      // Refresh groups list after creation to ensure we have latest data
      await loadGroups();
      
      // Return the created group (assuming response has data field for now)
      return newGroup.data || newGroup;
    } catch (err: any) {
      console.error('Error creating group:', err);
      setError(err.message);
      throw err;
    }
  };

  const updateGroup = async (groupId: number, updates: Partial<Group>): Promise<Group> => {
    setError(null);
    try {
      const updatedGroup = await groupAPI.updateGroup(groupId, updates);
      setGroups(prev => 
        prev.map(group => 
          group.id === groupId ? updatedGroup.data : group
        )
      );
      if (currentGroup?.id === groupId) {
        setCurrentGroup(updatedGroup.data);
      }
      return updatedGroup.data;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const deleteGroup = async (groupId: number): Promise<void> => {
    setError(null);
    try {
      await groupAPI.deleteGroup(groupId);
      setGroups(prev => prev.filter(group => group.id !== groupId));
      if (currentGroup?.id === groupId) {
        setCurrentGroup(null);
      }
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const addMember = async (groupId: number, username: string): Promise<void> => {
    setError(null);
    try {
      // Use inviteToGroup API since addMember is not available
      // For now, throw error since we need user ID, not username
      throw new Error(`Add member not implemented for group ${groupId} - API requires user ID, got username: ${username}`);
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const removeMember = async (groupId: number, userId: string): Promise<void> => {
    setError(null);
    try {
      const updatedGroup = await groupAPI.removeMember(groupId, userId);
      setGroups(prev => 
        prev.map(group => 
          group.id === groupId ? updatedGroup.data : group
        )
      );
      if (currentGroup?.id === groupId) {
        setCurrentGroup(updatedGroup.data);
      }
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  // Note: updateMemberRole is not available in the API, removing for now

  const leaveGroup = async (groupId: number): Promise<void> => {
    setError(null);
    try {
      await groupAPI.leaveGroup(groupId);
      setGroups(prev => prev.filter(group => group.id !== groupId));
      if (currentGroup?.id === groupId) {
        setCurrentGroup(null);
      }
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const refreshGroups = async () => {
    await loadGroups();
  };

  const selectGroup = (group: Group | null) => {
    setCurrentGroup(group);
  };

  return {
    groups,
    currentGroup,
    groupStats,
    isLoading,
    error,
    createGroup,
    updateGroup,
    deleteGroup,
    addMember,
    removeMember,
    leaveGroup,
    loadGroupById,
    loadGroupStats,
    refreshGroups,
    selectGroup,
  };
};
