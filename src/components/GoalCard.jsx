import React from 'react';
import { Calendar, Edit2, Trash2, CheckCircle2, Circle } from 'lucide-react';
import './GoalCard.css';

const GoalCard = ({ goal, onDelete, onToggleTask }) => {
  const formatShortDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="goal-card">
      <div className="goal-header">
        <div className="goal-info">
          <h3 className="goal-title">{goal.title}</h3>
          <div className="goal-meta">
            <span className={`goal-type-badge ${goal.type === 'short-term' ? 'short-term' : 'long-term'}`}>
              {goal.type}
            </span>
            <div className="goal-deadline">
              <Calendar size={14} />
              {formatShortDate(goal.deadline)}
            </div>
          </div>
        </div>
        <div className="goal-actions">
          <button className="goal-action-btn">
            <Edit2 className="goal-action-icon" size={16} />
          </button>
          <button 
            onClick={() => onDelete(goal.id)}
            className="goal-action-btn delete"
          >
            <Trash2 className="goal-action-icon delete" size={16} />
          </button>
        </div>
      </div>

      <div className="goal-progress">
        <div className="progress-header">
          <span className="progress-label">Progress</span>
          <span className="progress-value">{goal.progress}%</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${goal.progress}%` }}
          />
        </div>
      </div>

      <div className="goal-tasks">
        <div className="tasks-title">Tasks</div>
        {goal.tasks.map(task => (
          <div 
            key={task.id}
            onClick={() => onToggleTask(goal.id, task.id)}
            className="task-item"
          >
            {task.done ? (
              <CheckCircle2 className="task-icon done" size={18} />
            ) : (
              <Circle className="task-icon pending" size={18} />
            )}
            <span className={`task-text ${task.done ? 'done' : 'pending'}`}>
              {task.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GoalCard;