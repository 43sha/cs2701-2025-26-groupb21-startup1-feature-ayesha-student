import React from 'react';

function Sidebar({ onNavigate, onLogout, currentSection }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'sponsors', label: 'Sponsors' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'settings', label: 'Settings' },
    { id: 'reports', label: 'Reports' }
  ];

  return (
    <div className="sidebar">
      <h1>Admin</h1>
      <ul>
        {menuItems.map(item => (
          <li key={item.id}>
            <a 
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className={currentSection === item.id ? 'active' : ''}
            >
              {item.label}
            </a>
          </li>
        ))}
        <li>
          <a 
            href="#logout"
            onClick={(e) => {
              e.preventDefault();
              onLogout();
            }}
          >
            Logout
          </a>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
