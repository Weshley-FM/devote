import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import GoalCard from './GoalCard';
import './GoalsScreen.css';

const GoalsScreen = ({ goals, onDelete, onToggleTask, onShowAddGoal }) => {
  const [filter, setFilter] = useState('all');

  const filteredGoals = goals.filter(goal => {
    if (filter === 'all') return true;
    return goal.type === filter;
  });

  return (
    <div className="goals-screen">
      <div className="goals-header">
        <h1 className="goals-title">My Goals</h1>
        <button 
          onClick={onShowAddGoal}
          className="add-goal-btn"
        >
          <Plus className="add-goal-icon" size={18} />
          <span className="add-goal-text">Add Goal</span>
        </button>
      </div>

      <div className="filter-tabs">
        {['all', 'short-term', 'long-term'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`filter-tab ${filter === f ? 'active' : ''}`}
          >
            {f === 'all' ? 'All Goals' : f === 'short-term' ? 'Short-term' : 'Long-term'}
          </button>
        ))}
      </div>

      <div className="goals-list">
        {filteredGoals.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <p className="empty-title">No goals found</p>
            <p className="empty-subtitle">Create your first goal to get started</p>
          </div>
        ) : (
          filteredGoals.map(goal => (
            <GoalCard 
              key={goal.id} 
              goal={goal}
              onDelete={onDelete}
              onToggleTask={onToggleTask}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default GoalsScreen;