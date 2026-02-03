import React from 'react';
import { Calendar, Edit2, Zap } from 'lucide-react';
import './HomeScreen.css';

const HomeScreen = ({ goals }) => {
  const todayGoals = goals.slice(0, 2);
  const avgProgress = Math.round(goals.reduce((sum, goal) => sum + goal.progress, 0) / goals.length || 0);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="home-screen">
      <div className="focus-card">
        <div className="focus-header">
          <div className="focus-info">
            <div className="focus-label">Your Focus</div>
            <div className="focus-title">Software Development</div>
          </div>
          <button className="edit-focus-btn">
            <Edit2 size={16} />
          </button>
        </div>
        <div className="focus-subtitle">
          <Zap size={16} />
          <span>Stay focused on what matters most</span>
        </div>
      </div>

      <div className="today-goals-section">
        <div className="section-header">
          <h2 className="section-title">Today's Goals</h2>
          <button className="view-all-btn">View All</button>
        </div>
        <div className="today-goals-list">
          {todayGoals.map(goal => (
            <div key={goal.id} className="today-goal-card">
              <div className="today-goal-header">
                <div className="today-goal-info">
                  <div className="today-goal-title">{goal.title}</div>
                  <div className="today-goal-meta">
                    <Calendar className="today-goal-calendar" size={12} />
                    {formatDate(goal.deadline)}
                  </div>
                </div>
                <span className={`today-goal-type ${goal.type === 'short-term' ? 'short-term' : 'long-term'}`}>
                  {goal.type}
                </span>
              </div>
              <div className="today-goal-progress">
                <div className="today-progress-header">
                  <span className="today-progress-label">Progress</span>
                  <span className="today-progress-value">{goal.progress}%</span>
                </div>
                <div className="today-progress-bar">
                  <div className="today-progress-fill" style={{ width: `${goal.progress}%` }} />
                </div>
              </div>
              <div className="today-goal-tasks">
                {goal.tasks.filter(t => t.done).length} of {goal.tasks.length} tasks completed
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="quick-stats-section">
        <h2 className="quick-stats-title">Quick Stats</h2>
        <div className="stats-grid">
          <div className="stat-card active-goals">
            <div className="stat-value active-goals">{goals.length}</div>
            <div className="stat-label active-goals">Active Goals</div>
          </div>
          <div className="stat-card avg-progress">
            <div className="stat-value avg-progress">{avgProgress}%</div>
            <div className="stat-label avg-progress">Avg Progress</div>
          </div>
          <div className="stat-card days-streak">
            <div className="stat-value days-streak">12</div>
            <div className="stat-label days-streak">Days Streak</div>
          </div>
          <div className="stat-card completed">
            <div className="stat-value completed">8</div>
            <div className="stat-label completed">Completed</div>
          </div>
        </div>
      </div>

      <div className="motivation-card">
        <div className="motivation-emoji">💡</div>
        <div className="motivation-content">
          <div className="motivation-title">Daily Motivation</div>
          <div className="motivation-text">
            "The secret of getting ahead is getting started. Keep pushing forward!"
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;