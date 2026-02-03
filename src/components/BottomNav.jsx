import React from 'react';
import { Home, Target, TrendingUp, Award, User } from 'lucide-react';
import './BottomNav.css';

const BottomNav = ({ currentScreen, onNavigate }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'achievements', label: 'Badges', icon: Award },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <div className="bottom-nav">
      <div className="bottom-nav-container">
        {navItems.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`nav-item ${currentScreen === item.id ? 'active' : ''}`}
            >
              <Icon className="nav-item-icon" size={24} />
              <span className="nav-item-label">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;