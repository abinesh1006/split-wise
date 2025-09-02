import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  BellIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';

const Header: React.FC = () => {
  const location = useLocation();
  const { user } = useAuth();

  // Get page title based on current route
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/dashboard':
        return 'Dashboard';
      case '/expenses':
        return 'Expenses';
      case '/groups':
        return 'Groups';
      case '/analytics':
        return 'Analytics';
      case '/settings':
        return 'Settings';
      default:
        return 'RefineSplit';
    }
  };

  // Get greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 shadow-sm z-50">
      <div className="lg:pl-64"> {/* Account for desktop sidebar */}
        <div className="flex items-center justify-between px-4 lg:px-6 py-4">
          {/* Mobile Logo & Title / Desktop Title */}
          <div className="flex items-center space-x-3">
            {/* Mobile Logo - only show on mobile */}
            <div className="lg:hidden flex items-center space-x-2">
              <img src="/logo-refinesplit.svg" alt="RefineSplit" className="w-8 h-8" />
              <span className="text-xl font-bold text-gray-900">RefineSplit</span>
            </div>
            
            {/* Desktop Page Title and Greeting */}
            <div className="hidden lg:block">
              <h1 className="text-2xl font-bold text-gray-900">{getPageTitle()}</h1>
              {location.pathname === '/dashboard' && user && (
                <p className="text-sm text-gray-600 mt-1">
                  {getGreeting()}, <span className="font-medium">{user.username}</span>!
                </p>
              )}
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-3">
            {/* User Info - Mobile */}
            <div className="lg:hidden flex items-center space-x-2">
              {user && (
                <span className="text-sm font-medium text-gray-700">Hi, {user.username}</span>
              )}
            </div>

            {/* Notifications */}
            <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <BellIcon className="h-6 w-6" />
              {/* Notification badge */}
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                2
              </span>
            </button>

            {/* Settings - Desktop only */}
            <button className="hidden lg:flex p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <Cog6ToothIcon className="h-6 w-6" />
            </button>

            {/* User Avatar */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">
                  {user?.username?.charAt(0).toUpperCase() || 'U'}
                </span>
              </div>
              {/* Desktop user info */}
              <div className="hidden lg:block text-right">
                <p className="text-sm font-medium text-gray-900">{user?.username || 'User'}</p>
                <p className="text-xs text-gray-500">Free Plan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
