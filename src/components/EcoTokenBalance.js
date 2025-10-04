import React, { useState, useEffect } from 'react';
import './EcoTokenBalance.css';

const EcoTokenBalance = ({ userEcoTokens, lastReward, lastItem }) => {
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    if (lastReward > 0) {
      setShowNotification(true);
      setTimeout(() => {
        setShowNotification(false);
      }, 3000); // Hide notification after 3 seconds
    }
  }, [lastReward, userEcoTokens]);

  return (
    <div className="eco-token-balance-container">
      <h3>Eco-Token Balance</h3>
      <div className="token-balance-display">
        {userEcoTokens} <span className="token-symbol">ECO</span>
      </div>
      {showNotification && (
        <div className="token-notification">
          + {lastReward} ECO Tokens Rewarded for recycling {lastItem}!
        </div>
      )}
    </div>
  );
};

export default EcoTokenBalance;
