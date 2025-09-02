import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// Import page components
import ExpenseTracker from '../pages/ExpenseTracker';
import Welcome from '../pages/Welcome';
import Layout from '../components/Layout/Layout';

const AppRoutes: React.FC = () => {
  const { user, isLoading } = useAuth();
  
  const isAuthenticated = !!user;

  // Show loading spinner while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // If user is not authenticated, show welcome page
  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="*" element={<Welcome />} />
      </Routes>
    );
  }

  // User is authenticated, show main app
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<ExpenseTracker />} />
        <Route path="/expenses" element={<ExpenseTracker />} />
        <Route path="*" element={<ExpenseTracker />} />
      </Routes>
    </Layout>
  );
};

export default AppRoutes;
