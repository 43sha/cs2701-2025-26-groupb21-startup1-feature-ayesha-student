import React, { useState } from 'react';
import './AdminSide.css';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Sponsors from './components/Sponsors';
import Settings from './components/Settings';
import Reports from './components/Reports';
import Analytics from './components/Analytics';

function App() {
  const [currentSection, setCurrentSection] = useState('dashboard');

  const renderSection = () => {
    switch(currentSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'sponsors':
        return <Sponsors />;
      case 'settings':
        return <Settings />;
      case 'reports':
        return <Reports />;
      case 'analytics':
        return <Analytics />;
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
      <Sidebar 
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

export default App;
