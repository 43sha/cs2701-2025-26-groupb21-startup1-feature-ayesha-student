import React, { useState } from 'react';

function Dashboard() {
  const [activeMetric, setActiveMetric] = useState(null);

  const stats = [
    { title: 'Total Users', value: '1,234', icon: '👥', change: '+12%', color: '#3498db' },
    { title: 'Active Sessions', value: '567', icon: '🔄', change: '+5%', color: '#2ecc71' },
    { title: 'Sponsorships', value: '89', icon: '💰', change: '+23%', color: '#f39c12' },
    { title: 'Reports Today', value: '12', icon: '🚨', change: '-8%', color: '#e74c3c' }
  ];

  const recentActivity = [
    { id: 1, type: 'Sponsor Approved', company: 'TechCorp Industries', time: '2 hours ago', icon: '✓' },
    { id: 2, type: 'User Banned', username: 'john_spam', time: '4 hours ago', icon: '🚫' },
    { id: 3, type: 'Sponsorship Created', company: 'GreenLeaf Foundation', time: '6 hours ago', icon: '💚' },
    { id: 4, type: 'Report Filed', reason: 'Inappropriate Content', time: '8 hours ago', icon: '⚠️' },
  ];

  return (
    <>
      <div className="header">
        <h2>🎯 Admin Dashboard</h2>
        <p className="subtitle">Welcome back! Here's your platform overview.</p>
      </div>
      
      <div className="dashboard-grid">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className="card stat-card"
            onMouseEnter={() => setActiveMetric(index)}
            onMouseLeave={() => setActiveMetric(null)}
            style={{
              borderLeftColor: stat.color,
              transform: activeMetric === index ? 'translateY(-4px)' : 'translateY(0)',
              boxShadow: activeMetric === index ? `0 8px 16px ${stat.color}33` : '0 2px 8px rgba(0,0,0,0.1)'
            }}
          >
            <div className="stat-header">
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-change" style={{ color: stat.color }}>{stat.change}</span>
            </div>
            <h3>{stat.title}</h3>
            <p className="stat-value">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="dashboard-row">
        <div className="card activity-card">
          <h3>📊 Recent Activity</h3>
          <div className="activity-list">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="activity-item">
                <span className="activity-icon">{activity.icon}</span>
                <div className="activity-content">
                  <p className="activity-type">{activity.type}</p>
                  <p className="activity-detail">{activity.type.includes('User') ? 'User: ' : 'Company: '}{activity.company || activity.username}</p>
                </div>
                <span className="activity-time">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card quick-stats-card">
          <h3>⚡ Quick Stats</h3>
          <div className="quick-stats-list">
            <div className="quick-stat">
              <span className="qs-label">Pending Approvals</span>
              <span className="qs-value">7</span>
            </div>
            <div className="quick-stat">
              <span className="qs-label">Active Reports</span>
              <span className="qs-value">3</span>
            </div>
            <div className="quick-stat">
              <span className="qs-label">Platform Health</span>
              <span className="qs-value" style={{ color: '#2ecc71' }}>98%</span>
            </div>
            <div className="quick-stat">
              <span className="qs-label">Avg Response Time</span>
              <span className="qs-value">1.2s</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
