import React, { createContext, useContext, useState, useEffect } from 'react';

// Placeholder functions (replace with your backend API calls)
const saveUser = async (user: any) => {
  console.log('💾 Saving user:', user);
  localStorage.setItem('user', JSON.stringify(user));
};

const getUser = async (userId: string) => {
  console.log('👤 Getting user:', userId);
  const stored = localStorage.getItem('user');
  return stored ? JSON.parse(stored) : null;
};

const trackEvent = (eventName: string, properties?: any) => {
  console.log('📊 Analytics Event:', eventName, properties);
};

interface User {
  id: string;
  username: string;
  displayName?: string;
  email?: string;
  photoURL?: string;
  referralCode: string;
  joinedAt: string;
  currency: string;
  currencySymbol: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (userData: User) => Promise<void>;
  logout: () => void;
  updateUserProfile: (updates: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user exists in localStorage and sync with backend
    const initializeUser = async () => {
      try {
        const savedUser = localStorage.getItem('splitwise_user');
        const isAuth = localStorage.getItem('splitwise_authenticated');
        
        if (savedUser && isAuth === 'true') {
          const userData = JSON.parse(savedUser);
          
          // Try to get updated user from backend
          const backendUser = await getUser(userData.id);
          
          if (backendUser) {
            // Use backend data as the source of truth
            const syncedUser: User = {
              id: backendUser.id,
              username: backendUser.username,
              displayName: backendUser.displayName,
              email: backendUser.email,
              referralCode: userData.referralCode, // Keep referral code from local storage
              joinedAt: backendUser.joinedAt || userData.joinedAt,
              currency: backendUser.currency,
              currencySymbol: backendUser.currencySymbol
            };
            
            setUser(syncedUser);
            setIsAuthenticated(true);
            
            // Update localStorage with synced data
            localStorage.setItem('splitwise_user', JSON.stringify(syncedUser));
          } else {
            // Save current user to Firestore
            await saveUser({
              id: userData.id,
              username: userData.username,
              displayName: userData.displayName || userData.username,
              email: userData.email || '',
              currency: userData.currency || 'USD',
              currencySymbol: userData.currencySymbol || '$',
              joinedAt: userData.joinedAt || new Date().toISOString()
            });
            
            setUser(userData);
            setIsAuthenticated(true);
          }
        }
      } catch (error) {
        console.error('Error initializing user:', error);
        // If there's an error, clear localStorage and continue as guest
        localStorage.removeItem('splitwise_user');
        localStorage.removeItem('splitwise_authenticated');
      } finally {
        setIsLoading(false);
      }
    };

    initializeUser();
  }, []);

  const login = async (userData: User) => {
    try {
      // Save to Firestore
      await saveUser({
        id: userData.id,
        username: userData.username,
        displayName: userData.displayName || userData.username,
        email: userData.email || '',
        currency: userData.currency,
        currencySymbol: userData.currencySymbol,
        joinedAt: userData.joinedAt
      });
      
      // Update local state
      setUser(userData);
      setIsAuthenticated(true);
      
      // Save to localStorage for persistence
      localStorage.setItem('splitwise_user', JSON.stringify(userData));
      localStorage.setItem('splitwise_authenticated', 'true');
      
      // Track user login
      trackEvent('user_login', { 
        userId: userData.id, 
        username: userData.username 
      });
      
    } catch (error) {
      console.error('Error during login:', error);
      throw error;
    }
  };

  const updateUserProfile = async (updates: Partial<User>) => {
    if (!user) return;
    
    try {
      const updatedUser = { ...user, ...updates };
      
      // Update in Firestore
      const { id, ...userDataToSave } = updatedUser;
      await saveUser({
        id,
        ...userDataToSave,
        displayName: updatedUser.displayName || updatedUser.username,
        email: updatedUser.email || '',
        joinedAt: updatedUser.joinedAt
      });
      
      // Update local state
      setUser(updatedUser);
      localStorage.setItem('splitwise_user', JSON.stringify(updatedUser));
      
      trackEvent('user_profile_updated', { userId: user.id });
      
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('splitwise_user');
    localStorage.removeItem('splitwise_authenticated');
    // Clear other app data if needed
    localStorage.removeItem('splitwise_expenses');
    localStorage.removeItem('splitwise_groups');
    
    trackEvent('user_logout');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      isLoading, 
      login, 
      logout,
      updateUserProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
