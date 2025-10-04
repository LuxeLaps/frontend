import React, { useState } from 'react';
import SmartLogistics from './SmartLogistics';
import AuditTrail from './AuditTrail';
import EcoTokenBalance from './EcoTokenBalance';
import BinLevels from './BinLevels';
import './DashboardPage.css';

const DashboardPage = ({ appState, lastReward, lastItem }) => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="dashboard-page-container">
      <div className="dashboard-header">
        <div className="dashboard-title-section">
          <h1 className="dashboard-title">
            <span className="title-icon">📊</span>
            Analytics Dashboard
          </h1>
          <p className="dashboard-subtitle">
            Monitor your environmental impact and blockchain transactions
          </p>
        </div>
        
        <div className="dashboard-stats-summary">
          <div className="summary-card">
            <span className="summary-icon">🪙</span>
            <div className="summary-content">
              <span className="summary-value">{appState.userEcoTokens}</span>
              <span className="summary-label">ECO Tokens</span>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon">📦</span>
            <div className="summary-content">
              <span className="summary-value">{appState.auditTrail.length}</span>
              <span className="summary-label">Transactions</span>
            </div>
          </div>
          <div className="summary-card">
            <span className="summary-icon">♻️</span>
            <div className="summary-content">
              <span className="summary-value">
                {Math.round((appState.binLevels.recyclable / 100) * 100)}%
              </span>
              <span className="summary-label">Efficiency</span>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-tabs">
        <button
          className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          <span className="tab-icon">🏠</span>
          Overview
        </button>
        <button
          className={`tab-button ${activeTab === 'logistics' ? 'active' : ''}`}
          onClick={() => setActiveTab('logistics')}
        >
          <span className="tab-icon">🚚</span>
          Smart Logistics
        </button>
        <button
          className={`tab-button ${activeTab === 'audit' ? 'active' : ''}`}
          onClick={() => setActiveTab('audit')}
        >
          <span className="tab-icon">⛓️</span>
          Web3 Audit Trail
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'overview' && (
          <div className="overview-grid">
            <div className="overview-section">
              <EcoTokenBalance 
                userEcoTokens={appState.userEcoTokens} 
                lastReward={lastReward} 
                lastItem={lastItem} 
              />
            </div>
            <div className="overview-section">
              <BinLevels binLevels={appState.binLevels} />
            </div>
            <div className="overview-section full-width">
              <div className="quick-stats">
                <h3 className="section-title">
                  <span className="section-icon">⚡</span>
                  Quick Stats
                </h3>
                <div className="quick-stats-grid">
                  <div className="quick-stat-item">
                    <span className="stat-number">{appState.binLevels.recyclable}%</span>
                    <span className="stat-text">Recyclable Fill</span>
                  </div>
                  <div className="quick-stat-item">
                    <span className="stat-number">{appState.binLevels.organic}%</span>
                    <span className="stat-text">Organic Fill</span>
                  </div>
                  <div className="quick-stat-item">
                    <span className="stat-number">{appState.binLevels.hazardous}%</span>
                    <span className="stat-text">Hazardous Fill</span>
                  </div>
                  <div className="quick-stat-item">
                    <span className="stat-number">{appState.binLevels['e-waste']}%</span>
                    <span className="stat-text">E-Waste Fill</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'logistics' && (
          <div className="tab-content">
            <SmartLogistics binLevels={appState.binLevels} />
          </div>
        )}

        {activeTab === 'audit' && (
          <div className="tab-content">
            <AuditTrail auditTrail={appState.auditTrail} />
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
