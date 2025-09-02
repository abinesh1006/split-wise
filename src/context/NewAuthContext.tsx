import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth as useAPIAuth } from '../hooks/api/useAuth';
import { useFriends } from '../hooks/api/useFriends';
import { useGroups } from '../hooks/api/useGroups';
import type { User, FriendRequest } from '../api';

interface GroupInvitation {
  id: string;
  groupId: string;
  groupName: string;
  invitedBy: string;
  invitedByUsername: string;
  invitedUserId: string;
  invitedUsername: string;
  status: 'pending' | 'accepted' | 'declined';
  message?: string;
  createdAt: Date;
  respondedAt?: Date;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  friends: User[];
  friendRequests: FriendRequest[];
  groupInvitations: GroupInvitation[];
}

interface AuthContextType extends AuthState {
  // Authentication
  quickStart: (username?: string) => Promise<void>; // Quick start with username (no PIN required)
  loginWithPin: (username: string, pin: string) => Promise<void>; // Login with PIN if setup
  checkUsernameExists: (username: string) => Promise<User | null>; // Check if username exists
  setupPin: (pin: string) => Promise<void>; // Setup PIN from profile
  updatePin: (oldPin: string, newPin: string) => Promise<void>; // Update PIN
  logout: () => Promise<void>;
  
  // Friends
  searchUsers: (searchTerm: string) => Promise<User[]>;
  sendFriendRequest: (username: string) => Promise<void>;
  acceptFriendRequest: (requestId: string) => Promise<void>;
  refreshFriends: () => Promise<void>;
  refreshFriendRequests: () => Promise<void>;
  
  // Groups
  refreshGroupInvitations: () => Promise<void>;
  acceptGroupInvitation: (invitationId: string) => Promise<void>;
  declineGroupInvitation: (invitationId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
    friends: [],
    friendRequests: [],
    groupInvitations: [],
  });

  // Use API hooks
  const apiAuth = useAPIAuth();
  const friendsHook = useFriends();
  const groupsHook = useGroups();

  // Initialize auth state on mount and sync with localStorage
  useEffect(() => {
    const initializeAuth = () => {
      try {
        // Check localStorage for existing auth data
        const userName = localStorage.getItem('current_user_name');
        const userId = localStorage.getItem('current_user_id');
        const userData = localStorage.getItem('user_data');
        
        console.log('Initializing auth with:', { userName, userId, userData: !!userData });
        
        if (userName && userId && userData) {
          const user = JSON.parse(userData);
          setState(prev => ({
            ...prev,
            user,
            isAuthenticated: true,
            isLoading: false,
          }));
          
          console.log('Auth initialized successfully');
          // Refresh data in background
          refreshAllData();
        } else {
          console.log('No auth data found');
          setState(prev => ({ ...prev, isLoading: false }));
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        setState(prev => ({ ...prev, isLoading: false }));
      }
    };

    initializeAuth();
  }, []);

  // Update friends data
  useEffect(() => {
    if (friendsHook.friends) {
      setState(prev => ({ ...prev, friends: friendsHook.friends }));
    }
  }, [friendsHook.friends]);

  useEffect(() => {
    if (friendsHook.pendingRequests) {
      setState(prev => ({ ...prev, friendRequests: friendsHook.pendingRequests }));
    }
  }, [friendsHook.pendingRequests]);

  const refreshAllData = async () => {
    try {
      await friendsHook.refreshFriends();
      await groupsHook.refreshGroups();  // Add groups refresh
      // Add other data refreshing calls when available
    } catch (error) {
      console.error('Error refreshing data:', error);
    }
  };

  const quickStart = async (username?: string): Promise<void> => {
    try {
      let finalUsername = username;
      
      if (!finalUsername) {
        // Generate random username
        finalUsername = generateRandomUsername();
      }

      await apiAuth.quickStart(finalUsername);
      await refreshAllData();
    } catch (error) {
      throw error;
    }
  };

  const loginWithPin = async (username: string, pin: string): Promise<void> => {
    try {
      await apiAuth.loginWithPin(username, pin);
      
      // Refresh data after login
      await refreshAllData();
    } catch (error) {
      throw error;
    }
  };

  const checkUsernameExists = async (username: string): Promise<User | null> => {
    try {
      const exists = await apiAuth.checkUsernameExists(username);
      return exists ? ({ username } as User) : null;
    } catch (error) {
      console.log('Checking username:', username);
      return null;
    }
  };

  const setupPin = async (pin: string): Promise<void> => {
    await apiAuth.setupPin(pin);
  };

  const updatePin = async (oldPin: string, newPin: string): Promise<void> => {
    await apiAuth.updatePin(oldPin, newPin);
  };

  const handleLogout = async (): Promise<void> => {
    try {
      await apiAuth.logout();
      setState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
        friends: [],
        friendRequests: [],
        groupInvitations: [],
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const searchUsers = async (searchTerm: string): Promise<User[]> => {
    try {
      return await friendsHook.searchUsers(searchTerm);
    } catch (error) {
      console.error('Search users error:', error);
      return [];
    }
  };

  const sendFriendRequest = async (username: string): Promise<void> => {
    await friendsHook.sendFriendRequest(username);
    await refreshFriendRequests();
  };

  const acceptFriendRequest = async (requestId: string): Promise<void> => {
    await friendsHook.acceptFriendRequest(requestId);
    await refreshAllData();
  };

  const refreshFriends = async (): Promise<void> => {
    try {
      await friendsHook.refreshFriends();
    } catch (error) {
      console.error('Error refreshing friends:', error);
    }
  };

  const refreshFriendRequests = async (): Promise<void> => {
    try {
      await friendsHook.refreshFriends();
    } catch (error) {
      console.error('Error refreshing friend requests:', error);
    }
  };

  const refreshGroupInvitations = async (): Promise<void> => {
    try {
      // This would need to be implemented in the groups API
      console.log('Refreshing group invitations');
    } catch (error) {
      console.error('Error refreshing group invitations:', error);
    }
  };

  const acceptGroupInvitation = async (invitationId: string): Promise<void> => {
    // This would need to be implemented in the groups API
    console.log('Accepting group invitation:', invitationId);
    await refreshGroupInvitations();
  };

  const declineGroupInvitation = async (invitationId: string): Promise<void> => {
    // This would need to be implemented in the groups API
    console.log('Declining group invitation:', invitationId);
    await refreshGroupInvitations();
  };

  // Helper function to generate random username
  const generateRandomUsername = (): string => {
    const adjectives = ['Quick', 'Smart', 'Happy', 'Bright', 'Cool', 'Fast', 'Nice', 'Good'];
    const nouns = ['User', 'Person', 'Friend', 'Buddy', 'Pal', 'Mate', 'Guest', 'Star'];
    const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    const number = Math.floor(Math.random() * 1000);
    return `${adjective}${noun}${number}`;
  };

  const contextValue: AuthContextType = {
    ...state,
    quickStart,
    loginWithPin,
    checkUsernameExists,
    setupPin,
    updatePin,
    logout: handleLogout,
    searchUsers,
    sendFriendRequest,
    acceptFriendRequest,
    refreshFriends,
    refreshFriendRequests,
    refreshGroupInvitations,
    acceptGroupInvitation,
    declineGroupInvitation,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
