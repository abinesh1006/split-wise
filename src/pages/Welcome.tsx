import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

// Simple random username generator
const generateRandomUsername = () => {
  const adjectives = ['Smart', 'Cool', 'Happy', 'Quick', 'Bright', 'Swift', 'Bold', 'Clever', 'Lucky', 'Sunny'];
  const nouns = ['Panda', 'Tiger', 'Eagle', 'Shark', 'Wolf', 'Bear', 'Lion', 'Hawk', 'Fox', 'Owl'];
  const randomNum = Math.floor(Math.random() * 9999);
  
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  
  return `${adjective}${noun}${randomNum}`;
};

const Welcome: React.FC = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [useRandomName, setUseRandomName] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleGetStarted = () => {
    setIsLoading(true);
    
    const finalUsername = useRandomName ? generateRandomUsername() : username.trim();
    
    // Simple user data structure
    const userData = {
      id: Date.now().toString(),
      username: finalUsername,
      referralCode: referralCode.trim(),
      joinedAt: new Date().toISOString(),
      currency: 'USD',
      currencySymbol: '$'
    };
    
    // Use the auth context to login
    login(userData);
  };

  const randomSample = generateRandomUsername();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Welcome */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-2xl mb-4">
            <svg viewBox="0 0 40 40" className="w-8 h-8 text-white">
              <path
                fill="currentColor"
                d="M20 4L28 12H24V20H28L20 36L12 20H16V12H12L20 4Z"
              />
            </svg>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to RefineSplit</h1>
          <p className="text-gray-600">Split expenses with friends, track balances, and settle up easily</p>
        </div>

        {/* Welcome Card */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8">
          {/* Username Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">Choose your username</label>
            
            <div className="space-y-3">
              <label className="flex items-center space-x-3 p-3 border-2 border-indigo-200 rounded-2xl bg-indigo-50 cursor-pointer">
                <input
                  type="radio"
                  checked={useRandomName}
                  onChange={() => setUseRandomName(true)}
                  className="text-indigo-600"
                />
                <div className="flex-1">
                  <span className="text-sm font-medium text-gray-900">Generate random name</span>
                  <p className="text-xs text-gray-500">Example: {randomSample}</p>
                </div>
              </label>
              
              <label className="flex items-center space-x-3 p-3 border-2 border-gray-200 rounded-2xl cursor-pointer">
                <input
                  type="radio"
                  checked={!useRandomName}
                  onChange={() => setUseRandomName(false)}
                  className="text-indigo-600"
                />
                <span className="text-sm font-medium text-gray-900">Choose my own name</span>
              </label>
            </div>
            
            {!useRandomName && (
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="mt-3 w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                maxLength={30}
              />
            )}
          </div>

          {/* Referral Code */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Referral code <span className="text-gray-400">(optional)</span>
            </label>
            <input
              type="text"
              value={referralCode}
              onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
              placeholder="Enter referral code"
              className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              maxLength={20}
            />
            <p className="text-xs text-gray-500 mt-1">Got a referral code from a friend? Enter it here!</p>
          </div>

          {/* Get Started Button */}
          <button
            onClick={handleGetStarted}
            disabled={isLoading || (!useRandomName && !username.trim())}
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-semibold text-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Setting up...</span>
              </div>
            ) : (
              'Get Started'
            )}
          </button>
        </div>

        {/* Features Preview */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 mb-4">Everything is free! No premium features, no limits.</p>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl mb-1">💰</div>
              <p className="text-xs text-gray-600">Split Bills</p>
            </div>
            <div>
              <div className="text-2xl mb-1">📊</div>
              <p className="text-xs text-gray-600">Track Expenses</p>
            </div>
            <div>
              <div className="text-2xl mb-1">👥</div>
              <p className="text-xs text-gray-600">Group Management</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
