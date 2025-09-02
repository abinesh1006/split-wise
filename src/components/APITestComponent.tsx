import React, { useState } from 'react';
import { useAuth } from '../hooks/api/useAuth';
import { useGroups } from '../hooks/api/useGroups';
import { useFriends } from '../hooks/api/useFriends';
import { useExpenses } from '../hooks/api/useExpenses';

const APITestComponent: React.FC = () => {
  const { quickStart, loginWithPin, user, isAuthenticated, error: authError } = useAuth();
  const { createGroup, groups, isLoading: groupsLoading, error: groupsError } = useGroups();
  const { friends, isLoading: friendsLoading, error: friendsError } = useFriends();
  const { expenses, isLoading: expensesLoading, error: expensesError } = useExpenses();
  
  const [testResults, setTestResults] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const addResult = (result: string) => {
    setTestResults(prev => [...prev, result]);
  };

  const runFrontendTests = async () => {
    setIsRunning(true);
    setTestResults([]);
    
    try {
      addResult('🚀 Starting Frontend API Tests...');
      
      // Test 1: Quick Start Authentication
      addResult('Testing quick start authentication...');
      const testUsername = `frontendtest_${Date.now()}`;
      await quickStart(testUsername);
      addResult(`✅ Quick start successful for: ${testUsername}`);
      
      // Wait a bit for state to update
      setTimeout(async () => {
        // Test 2: Create Group
        addResult('Testing group creation...');
        try {
          await createGroup({ groupName: 'Frontend Test Group' });
          addResult('✅ Group creation successful');
        } catch (error) {
          addResult(`❌ Group creation failed: ${error}`);
        }
        
        // Test 3: Check if groups loaded
        addResult(`Groups loaded: ${groups?.length || 0} groups`);
        if (groupsError) {
          addResult(`❌ Groups error: ${groupsError}`);
        }
        
        // Test 4: Check friends
        addResult(`Friends loaded: ${friends?.length || 0} friends`);
        if (friendsError) {
          addResult(`❌ Friends error: ${friendsError}`);
        }
        
        // Test 5: Check expenses
        addResult(`Expenses loaded: ${expenses?.length || 0} expenses`);
        if (expensesError) {
          addResult(`❌ Expenses error: ${expensesError}`);
        }
        
        addResult('🎯 Frontend tests completed!');
        setIsRunning(false);
      }, 2000);
      
    } catch (error) {
      addResult(`❌ Test failed: ${error}`);
      setIsRunning(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Frontend API Integration Test</h2>
      
      <div className="mb-4">
        <p><strong>Authentication Status:</strong> {isAuthenticated ? '✅ Authenticated' : '❌ Not Authenticated'}</p>
        <p><strong>Current User:</strong> {user?.username || 'None'}</p>
        {authError && <p className="text-red-600"><strong>Auth Error:</strong> {authError}</p>}
      </div>

      <div className="mb-4">
        <button
          onClick={runFrontendTests}
          disabled={isRunning}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isRunning ? 'Running Tests...' : 'Run Frontend API Tests'}
        </button>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2">Loading States:</h3>
        <p>Groups Loading: {groupsLoading ? '⏳' : '✅'}</p>
        <p>Friends Loading: {friendsLoading ? '⏳' : '✅'}</p>
        <p>Expenses Loading: {expensesLoading ? '⏳' : '✅'}</p>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2">Data Counts:</h3>
        <p>Groups: {groups?.length || 0}</p>
        <p>Friends: {friends?.length || 0}</p>
        <p>Expenses: {expenses?.length || 0}</p>
      </div>

      {testResults.length > 0 && (
        <div className="bg-gray-100 p-4 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Test Results:</h3>
          <div className="text-sm font-mono">
            {testResults.map((result, index) => (
              <div key={index} className="mb-1">{result}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default APITestComponent;
