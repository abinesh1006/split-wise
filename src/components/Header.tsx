import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/NewAuthContext';
import { 
  BellIcon, 
  CalendarIcon
} from '@heroicons/react/24/outline';

const Header: React.FC = () => {
  const location = useLocation();
  const { user } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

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
        return 'Dashboard';
    }
  };

  const formatDateTime = (date: Date) => {
    return {
      time: date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
      }),
      date: date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      })
    };
  };

  const dateTime = formatDateTime(currentTime);

  return (
    <>
      {/* Mobile Header - Only visible on mobile */}
      <div className="lg:hidden">
        <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
          <div className="flex items-center justify-between p-4">
            {/* Left: Logo + Page Title */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">RS</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900">{getPageTitle()}</h1>
            </div>

            {/* Right: User Avatar */}
            <div className="flex items-center space-x-3">
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg">
                <BellIcon className="h-5 w-5" />
              </button>
              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                <span className="text-indigo-600 font-medium text-sm">
                  {user?.username?.[0]?.toUpperCase() || 'U'}
                </span>
              </div>
            </div>
          </div>
        </header>
      </div>

      {/* Desktop Header - Only visible on desktop */}
      <div className="hidden lg:block">
        <header className="fixed top-0 left-64 right-0 bg-white border-b border-gray-200 z-40">
          <div className="px-4 py-3">
            <div className="flex items-center justify-end">
              {/* Right: DateTime + User Info */}
              <div className="flex items-center space-x-6">
                {/* Date & Time */}
                <div className="flex items-center space-x-2 text-gray-600">
                  <CalendarIcon className="h-4 w-4" />
                  <div className="flex items-center space-x-2">
                    <p className="text-xs text-gray-500">{dateTime.date}</p>
                    <span className="text-gray-400">•</span>
                    <p className="text-xs font-semibold">{dateTime.time}</p>
                  </div>
                </div>

                {/* Notifications */}
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors relative">
                  <BellIcon className="h-4 w-4" />
                  <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    3
                  </span>
                </button>

                {/* User Profile */}
                <div className="flex items-center space-x-3 pl-3 border-l border-gray-200">
                  <div className="text-right">
                    <p className="text-xs font-medium text-gray-900">{user?.username || 'User'}</p>
                    <p className="text-xs text-gray-500">USD • @{user?.username}</p>
                  </div>
                  <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                    <span className="text-indigo-600 font-bold text-sm">
                      {user?.username?.[0]?.toUpperCase() || 'U'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
      </div>
    </>
  );
};

export default Header;
