import React from 'react';
import { CheckCircle2, Award } from 'lucide-react';
import './AchievementsScreen.css';

const AchievementsScreen = () => {
  const achievements = [
    { emoji: '🏆', title: 'First Goal', status: 'completed', gradient: 'from-yellow-50 to-amber-50', border: 'border-yellow-400' },
    { emoji: '🔥', title: '7 Day Streak', status: 'completed', gradient: 'from-blue-50 to-indigo-50', border: 'border-blue-400' },
    { emoji: '⚡', title: 'Fast Learner', status: 'completed', gradient: 'from-green-50 to-emerald-50', border: 'border-green-400' },
    { emoji: '🎯', title: 'Perfect Month', status: 'locked' }
  ];

  return (
    <div className="achievements-screen">
      <h1>Achievements</h1>

      <div className="achievements-grid">
        {achievements.map((achievement, index) => (
          <div 
            key={index}
            className={`achievement-card ${achievement.status === 'locked' ? 'locked' : `completed ${['yellow', 'blue', 'green'][index] || 'yellow'}`}`}
          >
            <div className="achievement-emoji">{achievement.emoji}</div>
            <div className="achievement-title">{achievement.title}</div>
            <div className="achievement-status">{achievement.status}</div>
          </div>
        ))}
      </div>

      <div className="recent-milestones">
        <h3>Recent Milestones</h3>
        <div className="milestones-list">
          <div className="milestone-item green">
            <CheckCircle2 className="milestone-icon" size={20} />
            <div className="milestone-content">
              <div>Completed "Master React Native"</div>
              <div>2 days ago</div>
            </div>
          </div>
          <div className="milestone-item blue">
            <Award className="milestone-icon blue" size={20} />
            <div className="milestone-content">
              <div>Reached 50% on all goals</div>
              <div>1 week ago</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementsScreen;