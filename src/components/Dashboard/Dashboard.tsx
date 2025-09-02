import React from 'react';

const Dashboard: React.FC = () => {
  // This will show balances, groups, and quick actions
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      {/* Balances summary, group overview, quick links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded shadow p-4">
          <h3 className="font-semibold mb-2">Your Balances</h3>
          {/* TODO: Show balances per group/member */}
        </div>
        <div className="bg-white rounded shadow p-4">
          <h3 className="font-semibold mb-2">Groups</h3>
          {/* TODO: List groups and quick actions */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
