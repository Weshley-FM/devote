import React, { useState } from 'react';
import { X } from 'lucide-react';
import './AddGoalModal.css';

const AddGoalModal = ({ show, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    title: '',
    type: 'short-term',
    deadline: '',
    tasks: ''
  });

  const handleSubmit = () => {
    if (!formData.title || !formData.deadline) {
      alert('Please fill in all required fields');
      return;
    }

    const tasksArray = formData.tasks
      .split('\n')
      .filter(task => task.trim())
      .map((task, index) => ({
        id: Date.now() + index,
        text: task.trim(),
        done: false
      }));

    onAdd({
      title: formData.title,
      type: formData.type,
      deadline: formData.deadline,
      tasks: tasksArray
    });

    setFormData({ title: '', type: 'short-term', deadline: '', tasks: '' });
    onClose();
  };

  if (!show) return null;

  return (
    <div 
      className="modal-overlay"
      onClick={onClose}
    >
      <div 
        className="modal-content"
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>Create New Goal</h2>
          <button onClick={onClose} className="modal-close-btn">
            <X size={20} />
          </button>
        </div>

        <div className="modal-form">
          <div>
            <label className="form-label">Goal Title</label>
            <input 
              type="text" 
              placeholder="e.g., Learn TypeScript" 
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="form-input" 
            />
          </div>

          <div>
            <label className="form-label">Goal Type</label>
            <div className="goal-type-grid">
              <button
                onClick={() => setFormData({ ...formData, type: 'short-term' })}
                className={`goal-type-btn short-term ${formData.type === 'short-term' ? 'selected' : ''}`}
              >
                Short-term
              </button>
              <button
                onClick={() => setFormData({ ...formData, type: 'long-term' })}
                className={`goal-type-btn long-term ${formData.type === 'long-term' ? 'selected' : ''}`}
              >
                Long-term
              </button>
            </div>
          </div>

          <div>
            <label className="form-label">Deadline</label>
            <input 
              type="date" 
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              className="form-input" 
            />
          </div>

          <div>
            <label className="form-label">Tasks (optional)</label>
            <textarea
              placeholder="Add tasks, one per line..."
              rows="4"
              value={formData.tasks}
              onChange={(e) => setFormData({ ...formData, tasks: e.target.value })}
              className="form-textarea"
            />
          </div>

          <button 
            onClick={handleSubmit}
            className="submit-btn"
          >
            Create Goal
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddGoalModal;