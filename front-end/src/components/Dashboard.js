import React from 'react';

function Dashboard() {
  const stats = [
    { title: 'Total Users', value: '1,234' },
    { title: 'Active Sessions', value: '567' },
    { title: 'System Status', value: 'Online' },
    { title: 'Last Updated', value: 'Today at 10:45 AM' }
  ];

  return (
    <>
      <div className="header">
        <h2>Dashboard</h2>
      </div>
      <div className="dashboard-grid">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <h3>{stat.title}</h3>
            <p>{stat.value}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Dashboard;
