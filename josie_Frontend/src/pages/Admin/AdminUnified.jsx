import React, { useState } from 'react';
import './AdminSide.css';
import AdminSidebar from '../../components/Admin/Sidebar.jsx';
import Dashboard from '../../components/Admin/Dashboard.jsx'
import Reports from '../../components/Admin/Reports.jsx';
import Analytics from '../../components/Admin/Analytics.jsx';
import Settings from '../../components/Admin/Settings.jsx';

export default function AdminUnified() {
  const [currentSection, setCurrentSection] = useState('dashboard');

  const renderSection = () => {
    switch(currentSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'reports':
        return <Reports />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      console.log('Logging out...');
      alert('Logged out successfully!');
    }
  };

  return (
    <div className="container">
      <AdminSidebar
        onNavigate={setCurrentSection}
        onLogout={handleLogout}
        currentSection={currentSection}
      />
      <div className="main-content">
        {renderSection()}
      </div>
    </div>
  );
}
