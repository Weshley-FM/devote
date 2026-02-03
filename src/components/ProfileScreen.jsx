import React from 'react';
import { ChevronRight } from 'lucide-react';
import './ProfileScreen.css';

const ProfileScreen = () => {
  const menuItems = [
    { label: 'Edit Profile', danger: false },
    { label: 'Notification Settings', danger: false },
    { label: 'Privacy & Security', danger: false },
    { label: 'Sign Out', danger: true }
  ];

  return (
    <div className="profile-screen">
      <div className="profile-header">
        <div className="profile-avatar">
          JD
        </div>
        <h1 className="profile-name">John Doe</h1>
        <p className="profile-email">john.doe@example.com</p>
        <div className="profile-badge">
          Premium Member
        </div>
      </div>

      <div className="account-stats">
        <h3>Account Statistics</h3>
        <div className="stats-list">
          {[
            { label: 'Member Since', value: 'Jan 2025' },
            { label: 'Total Goals Created', value: '12' },
            { label: 'Goals Completed', value: '8' },
            { label: 'Current Streak', value: '12 days' }
          ].map((stat, index) => (
            <div key={index} className="stat-item">
              <span className="stat-label">{stat.label}</span>
              <span className="stat-value">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="menu-list">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`menu-item ${item.danger ? 'danger' : ''}`}
          >
            <span className={`menu-label ${item.danger ? 'danger' : ''}`}>
              {item.label}
            </span>
            <ChevronRight className={`menu-icon ${item.danger ? 'danger' : ''}`} size={20} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProfileScreen;