import React from 'react';
import SmartLogistics from './SmartLogistics';
import BinLevels from './BinLevels';
import AuditTrail from './AuditTrail';
import EcoTokenBalance from './EcoTokenBalance';

const Dashboard = ({ appState, lastReward, lastItem }) => {
  const { binLevels, userEcoTokens, auditTrail } = appState;

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="dashboard-main">
        <div className="dashboard-left">
          <SmartLogistics lastItem={lastItem} />
          <BinLevels binLevels={binLevels} />
        </div>
        <div className="dashboard-right">
          <EcoTokenBalance balance={userEcoTokens} lastReward={lastReward} />
          <AuditTrail auditTrail={auditTrail} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
