import React, { useState } from 'react';
import { useAuth } from '../../context/NewAuthContext';
import { 
  UserIcon, 
  LockClosedIcon, 
  EyeIcon, 
  EyeSlashIcon,
  ArrowRightOnRectangleIcon,
  ArrowRightIcon,
  SparklesIcon,
  CheckCircleIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

interface AuthFormProps {
  onSuccess?: () => void;
}

const AuthForm: React.FC<AuthFormProps> = ({ onSuccess }) => {
  const [mode, setMode] = useState<'quick' | 'returning'>('quick');
  const [formData, setFormData] = useState({
    username: '',
    pin: '',
  });
  const [showPin, setShowPin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [suggestedUsername, setSuggestedUsername] = useState('');

  const { quickStart, loginWithPin, checkUsernameExists } = useAuth();

  // Generate suggested username on component mount
  React.useEffect(() => {
    generateNewSuggestion();
  }, []);

  const generateNewSuggestion = () => {
    // Generate scalable usernames for 1M+ MAU
    const prefixes = ['User', 'Guest', 'Member', 'Friend', 'Buddy', 'Star', 'Pro'];
    const timestamp = Date.now().toString(36);
    const randomNum = Math.floor(Math.random() * 9999) + 1000;
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    setSuggestedUsername(`${prefix}_${timestamp}_${randomNum}`);
  };

  const handleQuickStart = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const username = formData.username.trim() || suggestedUsername;
      
      if (!username) {
        setError('Please enter a username or use the suggested one.');
        setIsLoading(false);
        return;
      }

      // Check if username already exists
      const existingUser = await checkUsernameExists(username);
      if (existingUser) {
        if (existingUser.hasSetupPin) {
          setError('Username already exists with PIN protection. Use "Returning User" mode.');
        } else {
          setError('Username already taken. Please choose another.');
        }
        setIsLoading(false);
        return;
      }

      await quickStart(username);
      onSuccess?.();
    } catch (err: any) {
      setError(err.message || 'Failed to start. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReturningLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (!formData.username.trim()) {
        setError('Please enter your email.');
        setIsLoading(false);
        return;
      }

      if (!formData.pin) {
        setError('Please enter your PIN.');
        setIsLoading(false);
        return;
      }

      // API expects email, not username
      await loginWithPin(formData.username.trim(), formData.pin);
      onSuccess?.();
    } catch (err: any) {
      setError(err.message || 'Invalid email or PIN.');
    } finally {
      setIsLoading(false);
    }
  };

  const useSuggestedUsername = () => {
    setFormData({ ...formData, username: suggestedUsername });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <UserIcon className="h-8 w-8 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome to RefineSplit</h1>
          <p className="text-gray-600 mt-2">Track and split expenses with friends</p>
        </div>

        {/* Mode Toggle */}
        <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
          <button
            onClick={() => setMode('quick')}
            className={`flex-1 flex items-center justify-center py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              mode === 'quick'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <SparklesIcon className="h-4 w-4 mr-2" />
            Quick Start
          </button>
          <button
            onClick={() => setMode('returning')}
            className={`flex-1 flex items-center justify-center py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              mode === 'returning'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <ArrowRightOnRectangleIcon className="h-4 w-4 mr-2" />
            Returning User
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {mode === 'quick' ? (
          /* Quick Start Form */
          <form onSubmit={handleQuickStart} className="space-y-4">
            {/* Username Suggestion */}
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-blue-900">Suggested username:</p>
                <button
                  type="button"
                  onClick={generateNewSuggestion}
                  className="text-xs text-blue-600 hover:text-blue-800 underline flex items-center"
                >
                  <ArrowPathIcon className="h-3 w-3 mr-1" />
                  Generate New
                </button>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex-1 bg-white rounded-md px-3 py-2 border border-blue-200">
                  <span className="text-gray-900 font-medium text-sm">{suggestedUsername}</span>
                </div>
                <button
                  type="button"
                  onClick={useSuggestedUsername}
                  className="bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center text-sm"
                >
                  <CheckCircleIcon className="h-4 w-4 mr-1" />
                  Use
                </button>
              </div>
            </div>

            <div className="text-center text-sm text-gray-500">
              or
            </div>

            {/* Custom Username */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Enter your own username
              </label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Choose your username"
                  maxLength={50}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Username must be unique. Only letters, numbers, and underscores allowed.
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Starting...
                </div>
              ) : (
                <>
                  <ArrowRightIcon className="h-5 w-5 mr-2" />
                  Start Using RefineSplit
                </>
              )}
            </button>

            <p className="text-xs text-gray-500 text-center mt-4">
              You can set up a PIN later in Settings for secure future logins
            </p>
          </form>
        ) : (
          /* Returning User Form */
          <form onSubmit={handleReturningLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your email"
                  required
                  maxLength={50}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                PIN
              </label>
              <div className="relative">
                <LockClosedIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type={showPin ? "text" : "password"}
                  value={formData.pin}
                  onChange={(e) => setFormData({ ...formData, pin: e.target.value })}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your 4-digit PIN"
                  maxLength={4}
                  pattern="[0-9]{4}"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPin ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Enter the 4-digit PIN you set up in Settings
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Signing in...
                </div>
              ) : (
                <>
                  <ArrowRightOnRectangleIcon className="h-5 w-5 mr-2" />
                  Sign In
                </>
              )}
            </button>

            <div className="text-center mt-4">
              <button
                type="button"
                onClick={() => {
                  setMode('quick');
                  setError('');
                  setFormData({ username: '', pin: '' });
                }}
                className="text-sm text-blue-600 hover:text-blue-800 underline"
              >
                Don't have a PIN? Quick start instead
              </button>
            </div>
          </form>
        )}

        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-500">
            RefineSplit - Designed to scale to millions of users. Secure, fast, and reliable.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
