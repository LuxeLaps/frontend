import React from 'react';
import './BinLevels.css';

const BinLevels = ({ binLevels }) => {
  const getBarColor = (level) => {
    if (level > 80) return 'red';
    if (level > 50) return 'orange';
    return '#00A35C';
  };

  return (
    <div className="bin-levels-container">
      <h3>Bin Fill Levels</h3>
      <div className="bin-levels-list">
        {Object.keys(binLevels).map((category) => (
          <div key={category} className="bin-level-item">
            <span className="bin-category">{category}</span>
            <div className="progress-bar">
              <div
                className="progress-bar-fill"
                style={{ width: `${binLevels[category]}%`, backgroundColor: getBarColor(binLevels[category]) }}
              ></div>
            </div>
            <span className="bin-percentage">{binLevels[category]}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BinLevels;
