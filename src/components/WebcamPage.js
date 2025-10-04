import React, { useState } from 'react';
import WebcamFeed from './WebcamFeed';
import './WebcamPage.css';

const WebcamPage = ({ onDetection }) => {
  const [recentDetection, setRecentDetection] = useState(null);
  const [showReward, setShowReward] = useState(false);
  const [tokensEarned, setTokensEarned] = useState(0);

  const handleDetection = (detection) => {
    setRecentDetection(detection);
    
    // Show reward animation
    if (detection.wasteType && detection.wasteType !== 'No waste detected') {
      const tokens = Math.floor(Math.random() * 10) + 5; // 5-15 tokens
      setTokensEarned(tokens);
      setShowReward(true);
      
      // Hide reward after 3 seconds
      setTimeout(() => {
        setShowReward(false);
      }, 3000);
    }

    // Pass detection to parent
    if (onDetection) {
      onDetection(detection);
    }
  };

  return (
    <div className="webcam-page-container">
      <div className="webcam-content">
        <div className="webcam-header">
          <h1 className="webcam-title">
            <span className="title-icon">📹</span>
            Live Waste Detection
          </h1>
          <p className="webcam-subtitle">
            Position waste items in front of the camera for AI classification
          </p>
        </div>

        <div className="webcam-feed-wrapper">
          <WebcamFeed onDetection={handleDetection} />
          
          {/* Classification Label Overlay */}
          {recentDetection && (
            <div className="detection-overlay">
              <div className="detection-badge">
                <span className="detection-icon">
                  {recentDetection.wasteType === 'recyclable' && '♻️'}
                  {recentDetection.wasteType === 'organic' && '🌿'}
                  {recentDetection.wasteType === 'hazardous' && '⚠️'}
                  {recentDetection.wasteType === 'e-waste' && '🔌'}
                  {!recentDetection.wasteType && '🔍'}
                </span>
                <div className="detection-info">
                  <span className="detection-type">
                    {recentDetection.wasteType || 'Scanning...'}
                  </span>
                  {recentDetection.confidence && (
                    <span className="detection-confidence">
                      {(recentDetection.confidence * 100).toFixed(1)}% confident
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Token Reward Pop-up */}
          {showReward && (
            <div className="reward-popup">
              <div className="reward-content">
                <div className="reward-icon">🎉</div>
                <div className="reward-text">
                  <h3>Waste Classified!</h3>
                  <p className="reward-tokens">
                    +{tokensEarned} <span className="token-symbol">ECO</span>
                  </p>
                  <p className="reward-message">Keep going! Save the planet 🌍</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="webcam-stats">
          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <span className="stat-label">Detection Status</span>
              <span className="stat-value">
                {recentDetection ? 'Active' : 'Waiting...'}
              </span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⚡</div>
            <div className="stat-content">
              <span className="stat-label">Last Classification</span>
              <span className="stat-value">
                {recentDetection?.wasteType || 'None'}
              </span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <span className="stat-label">Confidence Level</span>
              <span className="stat-value">
                {recentDetection?.confidence 
                  ? `${(recentDetection.confidence * 100).toFixed(0)}%`
                  : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        <div className="webcam-tips">
          <h3 className="tips-title">💡 Pro Tips</h3>
          <ul className="tips-list">
            <li>Ensure good lighting for accurate detection</li>
            <li>Hold items steady in front of the camera</li>
            <li>Clean items give better classification results</li>
            <li>Earn ECO tokens for each successful classification</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WebcamPage;
