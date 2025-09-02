import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import Header from '../Header';
import { 
  HomeIcon, 
  PlusIcon, 
  UserGroupIcon, 
  UsersIcon,
  ChartBarIcon, 
  CogIcon 
} from '@heroicons/react/24/outline';

const MobileLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Fixed Header - Only show on mobile/tablet */}
      <div className="lg:hidden">
        <Header />
      </div>
      
      {/* Desktop Header - Include in the layout */}
      <Header />
      
      {/* Desktop Sidebar - Hidden on mobile, fixed positioning */}
      <div className="hidden lg:flex lg:flex-col lg:w-64 bg-white border-r border-gray-200 lg:fixed lg:left-0 lg:top-0 lg:h-screen lg:z-40">
        {/* Logo */}
        <div className="flex items-center h-16 px-4 border-b border-gray-200">
          <div className="pl-2 flex items-center space-x-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">RS</span>
            </div>
            <span className="text-xl gap-3 font-bold text-gray-900">Refine Split</span>
          </div>
        </div>

        {/* Navigation - Fixed content, no scrolling */}
        <nav className="flex-1 px-4 py-4 overflow-hidden">
          <div className="space-y-2">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 border-r-2 border-indigo-600'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              <HomeIcon className="h-5 w-5" />
              Dashboard
            </NavLink>

            <NavLink
              to="/expenses"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 border-r-2 border-indigo-600'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              <PlusIcon className="h-5 w-5" />
              Expenses
            </NavLink>

            <NavLink
              to="/groups"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 border-r-2 border-indigo-600'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              <UserGroupIcon className="h-5 w-5" />
              Groups
            </NavLink>

            <NavLink
              to="/friends"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 border-r-2 border-indigo-600'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              <UsersIcon className="h-5 w-5" />
              Friends
            </NavLink>

            <NavLink
              to="/analytics"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 border-r-2 border-indigo-600'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              <ChartBarIcon className="h-5 w-5" />
              Analytics
            </NavLink>

            <NavLink
              to="/settings"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 border-r-2 border-indigo-600'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              <CogIcon className="h-5 w-5" />
              Settings
            </NavLink>
          </div>
        </nav>
      </div>

      {/* Main Content - Adjust margin for fixed sidebar on desktop */}
      <div className="flex-1 lg:flex lg:flex-col lg:ml-64">
        <div className="flex-1 overflow-auto lg:pb-0 pb-20 pt-20 lg:pt-20"> {/* Add top padding on desktop for header */}
          <Outlet />
        </div>
      </div>

      {/* Mobile Bottom Navigation - Hidden on desktop */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 lg:hidden z-50">
        <nav className="flex justify-around py-2">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex flex-col items-center py-2 px-3 text-xs font-medium transition-colors ${
                isActive
                  ? 'text-indigo-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`
            }
          >
            <HomeIcon className="h-6 w-6 mb-1" />
            Dashboard
          </NavLink>

          <NavLink
            to="/expenses"
            className={({ isActive }) =>
              `flex flex-col items-center py-2 px-3 text-xs font-medium transition-colors ${
                isActive
                  ? 'text-indigo-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`
            }
          >
            <PlusIcon className="h-6 w-6 mb-1" />
            Expenses
          </NavLink>

          <NavLink
            to="/groups"
            className={({ isActive }) =>
              `flex flex-col items-center py-2 px-3 text-xs font-medium transition-colors ${
                isActive
                  ? 'text-indigo-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`
            }
          >
            <UserGroupIcon className="h-6 w-6 mb-1" />
            Groups
          </NavLink>

          <NavLink
            to="/friends"
            className={({ isActive }) =>
              `flex flex-col items-center py-2 px-3 text-xs font-medium transition-colors ${
                isActive
                  ? 'text-indigo-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`
            }
          >
            <UsersIcon className="h-6 w-6 mb-1" />
            Friends
          </NavLink>

          <NavLink
            to="/analytics"
            className={({ isActive }) =>
              `flex flex-col items-center py-2 px-3 text-xs font-medium transition-colors ${
                isActive
                  ? 'text-indigo-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`
            }
          >
            <ChartBarIcon className="h-6 w-6 mb-1" />
            Analytics
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex flex-col items-center py-2 px-3 text-xs font-medium transition-colors ${
                isActive
                  ? 'text-indigo-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`
            }
          >
            <CogIcon className="h-6 w-6 mb-1" />
            Settings
          </NavLink>
        </nav>
      </div>
    </div>
  );
};

export default MobileLayout;
