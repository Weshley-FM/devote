import React from 'react';
import './ProgressScreen.css';

const ProgressScreen = ({ goals }) => {
  const avgProgress = Math.round(goals.reduce((sum, goal) => sum + goal.progress, 0) / goals.length || 0);

  return (
    <div className="progress-screen">
      <h1 className="progress-title">Progress Overview</h1>

      <div className="overall-progress-card">
        <div className="overall-label">Overall Completion Rate</div>
        <div className="overall-value">{avgProgress}%</div>
        <div className="overall-bar">
          <div className="overall-fill" style={{ width: `${avgProgress}%` }} />
        </div>
      </div>

      <div className="monthly-progress-card">
        <h3 className="monthly-title">Monthly Progress</h3>
        <div className="monthly-list">
          <div className="monthly-item">
            <div className="monthly-header">
              <span className="monthly-label">January 2026</span>
              <span className="monthly-value jan">65%</span>
            </div>
            <div className="monthly-bar">
              <div className="monthly-fill jan" style={{ width: '65%' }} />
            </div>
          </div>
          <div className="monthly-item">
            <div className="monthly-header">
              <span className="monthly-label">December 2025</span>
              <span className="monthly-value dec">82%</span>
            </div>
            <div className="monthly-bar">
              <div className="monthly-fill dec" style={{ width: '82%' }} />
            </div>
          </div>
        </div>
      </div>

      <div className="consistency-card">
        <h3 className="consistency-title">Consistency Score</h3>
        <div className="consistency-score">
          <div className="consistency-value">8.5</div>
          <div className="consistency-out-of">Out of 10</div>
        </div>
        <div className="consistency-message">
          <div className="consistency-text">Excellent! Keep it up! 🎉</div>
        </div>
      </div>
    </div>
  );
};

export default ProgressScreen;