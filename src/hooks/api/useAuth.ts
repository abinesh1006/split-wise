import { useState, useEffect } from 'react';
import { authAPI, type User } from '../../api';

// Hook for authentication state management
export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize auth state on mount
  useEffect(() => {
    const initAuth = async () => {
      const userName = localStorage.getItem('current_user_name');
      const userId = localStorage.getItem('current_user_id');
      const userData = localStorage.getItem('user_data');

      console.log('useAuth: Initializing with:', { userName, userId, userData: !!userData });

      if (userName && userId && userData) {
        try {
          const user = JSON.parse(userData);
          setUser(user);
          setIsAuthenticated(true);
          console.log('useAuth: Authentication restored successfully');
        } catch (error) {
          console.error('useAuth: Error parsing user data:', error);
          // Clear corrupted data
          localStorage.removeItem('current_user_name');
          localStorage.removeItem('current_user_id');
          localStorage.removeItem('user_data');
        }
      } else {
        console.log('useAuth: No authentication data found');
      }
      setIsLoading(false);
    };

    initAuth();
  }, []);

  const quickStart = async (username: string): Promise<void> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await authAPI.register(username);
      
      console.log('QuickStart response:', response);
      
      if (response.success) {
        // Check if required fields are present
        if (!response.userId) {
          throw new Error('Registration response missing userId');
        }
        
        // Store user data in localStorage for header injection
        localStorage.setItem('current_user_name', response.userName);
        localStorage.setItem('current_user_id', response.userId.toString());
        
        // Create a user object for local state
        const user = {
          id: response.userId.toString(),
          username: response.userName,
          displayName: response.userName,
          currency: 'USD',
          currencySymbol: '$',
          hasSetupPin: false,
          createdAt: new Date().toISOString(),
          lastSeen: new Date().toISOString(),
        };
        
        localStorage.setItem('user_data', JSON.stringify(user));
        setUser(user);
        setIsAuthenticated(true);
      } else {
        throw new Error(response.message || 'Registration failed');
      }
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithPin = async (email: string, pin: string): Promise<void> => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await authAPI.loginWithPin(email, pin);
      
      console.log('Login response:', response);
      
      if (response.success) {
        // Check if required fields are present
        if (!response.user || !response.user.id) {
          throw new Error('Login response missing user or user.id');
        }
        
        // Store user data in localStorage for header injection
        localStorage.setItem('current_user_name', response.user.userName);
        localStorage.setItem('current_user_id', response.user.id.toString());
        
        // Create a user object for local state
        const user = {
          id: response.user.id.toString(),
          username: response.user.userName,
          displayName: response.user.name || response.user.userName,
          email: response.user.email,
          phone: response.user.phone,
          currency: 'USD',
          currencySymbol: '$',
          hasSetupPin: true,
          createdAt: new Date().toISOString(),
          lastSeen: new Date().toISOString(),
        };
        
        localStorage.setItem('user_data', JSON.stringify(user));
        setUser(user);
        setIsAuthenticated(true);
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const checkUsernameExists = async (username: string): Promise<boolean> => {
    return await authAPI.checkUsernameExists(username);
  };

  const setupPin = async (pin: string): Promise<void> => {
    try {
      await authAPI.setupPin(pin);
      // Refresh user data
      const profile = await authAPI.getProfile();
      if (profile.success && profile.data) {
        setUser(profile.data);
        localStorage.setItem('user_data', JSON.stringify(profile.data));
      }
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const updatePin = async (currentPin: string, newPin: string): Promise<void> => {
    try {
      // Note: updatePin is not available in your API spec
      // You might need to implement this endpoint
      console.log('Update PIN not available in API:', { currentPin, newPin });
      throw new Error('Update PIN endpoint not available');
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const updateProfile = async (profileData: Partial<User>): Promise<void> => {
    try {
      // Note: updateProfile is not available in your API spec
      // You might need to implement this endpoint
      console.log('Update profile not available in API:', profileData);
      throw new Error('Update profile endpoint not available');
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      // Call logout API if available
      // await authAPI.logout();
    } catch (err) {
      // Continue logout even if API call fails
      console.error('Logout API error:', err);
    } finally {
      // Clear all auth-related storage
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user_data');
      localStorage.removeItem('current_user_name');
      localStorage.removeItem('current_user_id');
      
      // Reset state
      setUser(null);
      setIsAuthenticated(false);
      setError(null);
    }
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    quickStart,
    loginWithPin,
    checkUsernameExists,
    setupPin,
    updatePin,
    updateProfile,
    logout,
  };
};
