import { useState, useEffect } from 'react';

// Hook to track authentication state across the application
export const useAuthState = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user has valid auth data
    const checkAuthState = () => {
      const userName = localStorage.getItem('current_user_name');
      const userId = localStorage.getItem('current_user_id');
      const userData = localStorage.getItem('user_data');
      
      console.log('Auth check:', { userName, userId, userData: !!userData });
      
      // User is authenticated if we have userName and userId (the headers your backend needs)
      const authenticated = !!(userName && userId && userData);
      setIsAuthenticated(authenticated);
      setIsLoading(false);
      
      console.log('Authentication state:', authenticated);
    };

    checkAuthState();

    // Listen for storage changes (logout from another tab)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'current_user_name' || e.key === 'current_user_id' || e.key === 'user_data') {
        console.log('Storage changed, rechecking auth');
        checkAuthState();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return { isAuthenticated, isLoading };
};
