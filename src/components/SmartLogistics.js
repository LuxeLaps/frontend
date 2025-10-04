import React, { useState, useEffect } from 'react';
import { Bar, Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import './SmartLogistics.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend);

const SmartLogistics = ({ binLevels }) => {
  const [truckSimulation, setTruckSimulation] = useState({
    truck1: { status: 'En Route', eta: 15, progress: 60 },
    truck2: { status: 'Idle', eta: 0, progress: 0 },
    truck3: { status: 'Loading', eta: 25, progress: 30 }
  });

  // Simulate truck movement
  useEffect(() => {
    const interval = setInterval(() => {
      setTruckSimulation(prev => ({
        truck1: { 
          ...prev.truck1, 
          eta: Math.max(0, prev.truck1.eta - 1),
          progress: Math.min(100, prev.truck1.progress + 2)
        },
        truck2: prev.truck2,
        truck3: { 
          ...prev.truck3, 
          eta: Math.max(0, prev.truck3.eta - 1),
          progress: Math.min(100, prev.truck3.progress + 1.5)
        }
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const barData = {
    labels: ['Recyclable', 'Organic', 'Hazardous', 'E-Waste'],
    datasets: [
      {
        label: 'Fill Level (%)',
        data: [
          binLevels.recyclable || 0,
          binLevels.organic || 0,
          binLevels.hazardous || 0,
          binLevels['e-waste'] || 0
        ],
        backgroundColor: [
          'rgba(16, 185, 129, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: [
          'rgba(16, 185, 129, 1)',
          'rgba(34, 197, 94, 1)',
          'rgba(251, 146, 60, 1)',
          'rgba(239, 68, 68, 1)',
        ],
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  const lineData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Collection Efficiency',
        data: [65, 75, 82, 90],
        borderColor: 'rgba(16, 185, 129, 1)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          font: { size: 12, weight: 'bold' },
          color: '#1e293b',
          padding: 15
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        padding: 12,
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 13 },
        borderColor: '#10b981',
        borderWidth: 1
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value) {
            return value + '%';
          },
          color: '#64748b',
          font: { size: 11 }
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      },
      x: {
        ticks: {
          color: '#64748b',
          font: { size: 11 }
        },
        grid: {
          display: false
        }
      }
    }
  };

  const getStatusColor = (level) => {
    if (level >= 80) return 'danger';
    if (level >= 60) return 'warning';
    return 'success';
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'En Route': return '🚚';
      case 'Loading': return '📦';
      case 'Idle': return '⏸️';
      default: return '✓';
    }
  };

  return (
    <div className="smart-logistics-container">
      <div className="logistics-header">
        <h2 className="logistics-title">
          <span className="title-icon">🚚</span>
          Smart Logistics Management
        </h2>
        <p className="logistics-subtitle">Real-time monitoring and optimization</p>
      </div>

      <div className="logistics-grid">
        {/* Bin Fill Levels Chart */}
        <div className="logistics-card chart-card">
          <h3 className="card-title">
            <span className="card-icon">📊</span>
            Current Bin Levels
          </h3>
          <div className="chart-container">
            <Bar data={barData} options={chartOptions} />
          </div>
        </div>

        {/* Collection Efficiency Trend */}
        <div className="logistics-card chart-card">
          <h3 className="card-title">
            <span className="card-icon">📈</span>
            Collection Efficiency Trend
          </h3>
          <div className="chart-container">
            <Line data={lineData} options={chartOptions} />
          </div>
        </div>

        {/* Progress Bars Section */}
        <div className="logistics-card full-width">
          <h3 className="card-title">
            <span className="card-icon">📦</span>
            Bin Fill Status
          </h3>
          <div className="progress-bars-grid">
            {Object.entries(binLevels).map(([bin, level]) => (
              <div key={bin} className="progress-item">
                <div className="progress-header">
                  <span className="progress-label">{bin}</span>
                  <span className={`progress-badge ${getStatusColor(level)}`}>
                    {level}%
                  </span>
                </div>
                <div className="progress-bar-wrapper">
                  <div 
                    className={`progress-bar-fill ${getStatusColor(level)}`}
                    style={{ width: `${level}%` }}
                  >
                    <span className="progress-shine"></span>
                  </div>
                </div>
                {level >= 80 && (
                  <div className="progress-alert">
                    <span className="alert-icon">⚠️</span>
                    <span className="alert-text">Collection Required</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Truck Status Tracking */}
        <div className="logistics-card full-width">
          <h3 className="card-title">
            <span className="card-icon">🚛</span>
            Fleet Status Tracker
          </h3>
          <div className="truck-status-grid">
            <div className="truck-card">
              <div className="truck-header">
                <span className="truck-icon">{getStatusIcon(truckSimulation.truck1.status)}</span>
                <div className="truck-info">
                  <span className="truck-name">Truck Alpha</span>
                  <span className={`truck-status ${truckSimulation.truck1.status === 'En Route' ? 'active' : 'idle'}`}>
                    {truckSimulation.truck1.status}
                  </span>
                </div>
              </div>
              {truckSimulation.truck1.status === 'En Route' && (
                <>
                  <div className="truck-progress">
                    <div className="truck-progress-bar">
                      <div 
                        className="truck-progress-fill"
                        style={{ width: `${truckSimulation.truck1.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="truck-details">
                    <span className="truck-eta">ETA: {truckSimulation.truck1.eta} mins</span>
                    <span className="truck-destination">→ Recycling Center</span>
                  </div>
                </>
              )}
            </div>

            <div className="truck-card">
              <div className="truck-header">
                <span className="truck-icon">{getStatusIcon(truckSimulation.truck2.status)}</span>
                <div className="truck-info">
                  <span className="truck-name">Truck Beta</span>
                  <span className={`truck-status idle`}>
                    {truckSimulation.truck2.status}
                  </span>
                </div>
              </div>
              <div className="truck-details">
                <span className="truck-location">📍 Depot Station</span>
              </div>
            </div>

            <div className="truck-card">
              <div className="truck-header">
                <span className="truck-icon">{getStatusIcon(truckSimulation.truck3.status)}</span>
                <div className="truck-info">
                  <span className="truck-name">Truck Gamma</span>
                  <span className={`truck-status ${truckSimulation.truck3.status === 'Loading' ? 'active' : 'idle'}`}>
                    {truckSimulation.truck3.status}
                  </span>
                </div>
              </div>
              {truckSimulation.truck3.status === 'Loading' && (
                <>
                  <div className="truck-progress">
                    <div className="truck-progress-bar">
                      <div 
                        className="truck-progress-fill"
                        style={{ width: `${truckSimulation.truck3.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="truck-details">
                    <span className="truck-eta">Completion: {truckSimulation.truck3.eta} mins</span>
                    <span className="truck-destination">→ Collection Zone B</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartLogistics;
