import React, { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';
import { useAuth } from '../context/NewAuthContext';
import APITestComponent from '../components/APITestComponent';
import { 
  LockClosedIcon, 
  EyeIcon, 
  EyeSlashIcon,
  CheckCircleIcon,
  ExclamationCircleIcon
} from '@heroicons/react/24/outline';

const Settings: React.FC = () => {
  const { state, dispatch } = useExpense();
  const { user, logout, setupPin, updatePin } = useAuth();
  const [profile, setProfile] = useState({
    name: state.currentUser?.name || '',
    email: state.currentUser?.email || '',
  });
  const [pinForm, setPinForm] = useState({
    newPin: '',
    confirmPin: '',
    currentPin: '',
  });
  const [showPin, setShowPin] = useState(false);
  const [pinError, setPinError] = useState('');
  const [pinSuccess, setPinSuccess] = useState('');
  const [isUpdatingPin, setIsUpdatingPin] = useState(false);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout? All your data will be cleared.')) {
      logout();
    }
  };

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (state.currentUser) {
      const updatedUser = {
        ...state.currentUser,
        name: profile.name,
        email: profile.email,
      };
      dispatch({ type: 'SET_CURRENT_USER', payload: updatedUser });
    }
  };

  const handleCurrencyChange = (currency: string) => {
    const currencyMap: Record<string, string> = {
      'USD': '$',
      'EUR': '€',
      'GBP': '£',
      'INR': '₹'
    };
    
    dispatch({
      type: 'SET_CURRENCY',
      payload: {
        currency,
        symbol: currencyMap[currency] || '$'
      }
    });
  };

  const validatePin = (pin: string): string | null => {
    if (pin.length !== 4) return 'PIN must be 4 digits';
    if (!/^\d{4}$/.test(pin)) return 'PIN must contain only numbers';
    return null;
  };

  const handlePinSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinError('');
    setPinSuccess('');

    if (pinForm.newPin !== pinForm.confirmPin) {
      setPinError('PINs do not match');
      return;
    }

    const pinValidation = validatePin(pinForm.newPin);
    if (pinValidation) {
      setPinError(pinValidation);
      return;
    }

    setIsUpdatingPin(true);
    try {
      if (user?.hasSetupPin) {
        await updatePin(pinForm.currentPin, pinForm.newPin);
        setPinSuccess('PIN updated successfully');
      } else {
        await setupPin(pinForm.newPin);
        setPinSuccess('PIN setup successfully');
      }
      setPinForm({ newPin: '', confirmPin: '', currentPin: '' });
    } catch (error: any) {
      setPinError(error.message || 'Failed to setup PIN');
    } finally {
      setIsUpdatingPin(false);
    }
  };

  const resetPinForm = () => {
    setPinForm({ newPin: '', confirmPin: '', currentPin: '' });
    setPinError('');
    setPinSuccess('');
  };

  return (
    <div className="space-y-6 p-6">
      <div className="grid gap-6 md:grid-cols-2">
        {/* Profile Settings */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Profile</h2>
          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Update Profile
            </button>
          </form>
        </div>

        {/* PIN Security */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center mb-4">
            <LockClosedIcon className="h-5 w-5 text-blue-600 mr-2" />
            <h2 className="text-lg font-semibold text-gray-900">
              {user?.hasSetupPin ? 'Update PIN' : 'Setup Security PIN'}
            </h2>
          </div>
          
          {!user?.hasSetupPin ? (
            <div className="mb-4 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-start">
                <ExclamationCircleIcon className="h-5 w-5 text-blue-600 mt-0.5 mr-2" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium">Secure your account</p>
                  <p>Setup a 4-digit PIN to secure your future logins and protect your data.</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="mb-4 p-3 bg-green-50 rounded-lg">
              <div className="flex items-start">
                <CheckCircleIcon className="h-5 w-5 text-green-600 mt-0.5 mr-2" />
                <div className="text-sm text-green-800">
                  <p className="font-medium">PIN is active</p>
                  <p>Your account is secured with a PIN. You can update it below.</p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handlePinSetup} className="space-y-4">
            {user?.hasSetupPin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Current PIN
                </label>
                <div className="relative">
                  <input
                    type={showPin ? "text" : "password"}
                    value={pinForm.currentPin}
                    onChange={(e) => setPinForm({ ...pinForm, currentPin: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter current PIN"
                    maxLength={4}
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
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {user?.hasSetupPin ? 'New PIN' : 'PIN'}
              </label>
              <div className="relative">
                <input
                  type={showPin ? "text" : "password"}
                  value={pinForm.newPin}
                  onChange={(e) => setPinForm({ ...pinForm, newPin: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter 4-digit PIN"
                  maxLength={4}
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
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm PIN
              </label>
              <input
                type={showPin ? "text" : "password"}
                value={pinForm.confirmPin}
                onChange={(e) => setPinForm({ ...pinForm, confirmPin: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Confirm PIN"
                maxLength={4}
                required
              />
            </div>

            {pinError && (
              <div className="p-3 bg-red-50 rounded-lg">
                <div className="flex items-start">
                  <ExclamationCircleIcon className="h-5 w-5 text-red-600 mt-0.5 mr-2" />
                  <p className="text-sm text-red-800">{pinError}</p>
                </div>
              </div>
            )}

            {pinSuccess && (
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-green-600 mt-0.5 mr-2" />
                  <p className="text-sm text-green-800">{pinSuccess}</p>
                </div>
              </div>
            )}

            <div className="flex space-x-3">
              <button
                type="submit"
                disabled={isUpdatingPin}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isUpdatingPin ? 'Processing...' : (user?.hasSetupPin ? 'Update PIN' : 'Setup PIN')}
              </button>
              <button
                type="button"
                onClick={resetPinForm}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Clear
              </button>
            </div>
          </form>
        </div>

        {/* App Preferences */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Preferences</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
              <select 
                value={state.currency}
                onChange={(e) => handleCurrencyChange(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="INR">INR (₹)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date Format</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Data</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Export Data</p>
                <p className="text-sm text-gray-500">Download your expenses as CSV</p>
              </div>
              <button className="bg-gray-200 text-gray-800 px-3 py-1 rounded hover:bg-gray-300 transition-colors">
                Export
              </button>
            </div>
            <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Clear All Data</p>
                <p className="text-sm text-gray-500">This action cannot be undone</p>
              </div>
              <button className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition-colors">
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">About</h2>
          <div className="space-y-3 text-sm text-gray-600">
            <p><strong>Version:</strong> 1.0.0</p>
            <p><strong>Total Expenses:</strong> {state.expenses.length}</p>
            <p><strong>Total Groups:</strong> {state.groups.length}</p>
            <p><strong>Last Updated:</strong> {new Date().toLocaleDateString()}</p>
          </div>
        </div>

        {/* Account Settings */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Account</h2>
          
          <div className="space-y-4">
            {user && (
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm font-medium text-gray-700">Username</p>
                <p className="text-lg text-gray-900">{user.username}</p>
                <p className="text-xs text-gray-500 mt-1">
                  Member since {new Date(user.createdAt).toLocaleDateString()}
                </p>
              </div>
            )}
            
            <div className="pt-4 border-t border-gray-200">
              <button
                onClick={handleLogout}
                className="w-full bg-red-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors"
              >
                Logout & Clear Data
              </button>
              <p className="text-xs text-gray-500 mt-2 text-center">
                This will clear all your expenses, groups, and account data
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
