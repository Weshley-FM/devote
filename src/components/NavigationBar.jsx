import React from 'react';
import { Menu, Target, Search, Bell } from 'lucide-react';
import './NavigationBar.css';

const NavigationBar = ({ onMenuToggle }) => {
  return (
    <div className="navigation-bar">
      <div className="nav-container">
        <div className="nav-left">
          <button onClick={onMenuToggle} className="menu-btn">
            <Menu className="menu-icon" size={20} />
          </button>
          <div className="logo-section">
            <Target className="logo-icon" size={24} />
            <span className="logo-text">Devote</span>
          </div>
        </div>
        <div className="nav-right">
          <button className="nav-btn">
            <Search className="nav-icon" size={20} />
          </button>
          <button className="nav-btn">
            <Bell className="nav-icon" size={20} />
            <span className="notification-badge"></span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NavigationBar;