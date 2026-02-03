import React from 'react';
import { X, Target, Home, BarChart3, Award, User, Settings } from 'lucide-react';
import './SideMenu.css';

const SideMenu = ({ show, onClose, currentScreen, onNavigate }) => {
  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'goals', label: 'My Goals', icon: Target },
    { id: 'progress', label: 'Progress', icon: BarChart3 },
    { id: 'achievements', label: 'Achievements', icon: Award }
  ];

  return (
    <div 
      className={`side-menu-overlay ${show ? '' : 'hidden'}`}
      onClick={onClose}
    >
      <div 
        className={`side-menu ${show ? 'open' : ''}`}
        onClick={e => e.stopPropagation()}
      >
        <div className="side-menu-header">
          <div className="side-menu-top">
            <div className="side-menu-logo">
              <Target className="side-menu-logo-icon" size={24} />
              <span className="side-menu-logo-text">Devote</span>
            </div>
            <button onClick={onClose} className="side-menu-close-btn">
              <X size={20} />
            </button>
          </div>
          <div className="side-menu-user">
            <div className="side-menu-avatar">
              JD
            </div>
            <div className="side-menu-user-info">
              <div>John Doe</div>
              <div>Premium Member</div>
            </div>
          </div>
        </div>
        
        <div className="side-menu-content">
          <nav className="side-menu-nav">
            {menuItems.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`nav-item ${currentScreen === item.id ? 'active' : ''}`}
                >
                  <Icon className="nav-icon" size={20} />
                  <span className="nav-label">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="side-menu-settings">
            <div className="settings-title">SETTINGS</div>
            <button 
              onClick={() => onNavigate('profile')}
              className="settings-item"
            >
              <User className="settings-icon" size={20} />
              <span className="settings-label">Profile</span>
            </button>
            <button className="settings-item">
              <Settings className="settings-icon" size={20} />
              <span className="settings-label">Settings</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideMenu;