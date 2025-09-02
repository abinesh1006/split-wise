import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MobileLayout from './components/Layout/MobileLayout';
import ExpenseTracker from './pages/ExpenseTracker';
import Expenses from './pages/Expenses';
import NewGroups from './pages/NewGroups';
import Friends from './pages/Friends';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import AuthForm from './components/auth/AuthForm';
import { ExpenseProvider } from './context/ExpenseContext';
import { AuthProvider, useAuth } from './context/NewAuthContext';
import { runAPIValidationTest } from './utils/apiValidationTest';

const AppRoutes: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthForm />;
  }

  return (
    <Routes>
      <Route path="/" element={<MobileLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<ExpenseTracker />} />
        <Route path="expenses" element={<Expenses />} />
        <Route path="groups" element={<NewGroups />} />
        <Route path="friends" element={<Friends />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
};

const App: React.FC = () => {
  // Make API validation test available globally
  React.useEffect(() => {
    (window as any).runAPIValidationTest = runAPIValidationTest;
  }, []);

  return (
    <AuthProvider>
      <ExpenseProvider>
        <Router>
          <AppRoutes />
        </Router>
      </ExpenseProvider>
    </AuthProvider>
  );
};

export default App;
