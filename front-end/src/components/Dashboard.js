import React, { useState } from 'react';

function Dashboard() {
  // Mock data from various sections
  const [dashboardData] = useState({
    sponsors: {
      total: 5,
      pending: 3,
      underReview: 1,
      approved: 1,
      rejected: 0,
      topBudget: '$200,000'
    },
    reports: {
      total: 25,
      unreviewed: 8,
      critical: 3,
      resolved: 12,
      recent: [
        { id: 'RPT-001', type: 'Harassment', severity: 'High' },
        { id: 'RPT-002', type: 'Fraud', severity: 'Critical' },
        { id: 'RPT-003', type: 'Plagiarism', severity: 'Medium' }
      ]
    },
    users: {
      active: 1234,
      banned: 12,
      flagged: 8,
      newThisWeek: 45
    },
    system: {
      status: 'Operational',
      uptime: '99.8%',
      lastBackup: 'Today at 02:00 AM',
      timestamp: new Date().toLocaleString()
    }
  });

  return (
    <>
      <div className="header">
        <h2>Dashboard Overview</h2>
        <p className="timestamp">Last updated: {dashboardData.system.timestamp}</p>
      </div>

      {/* Top KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card kpi-sponsors">
          <div className="kpi-icon">🤝</div>
          <div className="kpi-content">
            <h3>Sponsors</h3>
            <div className="kpi-value">{dashboardData.sponsors.total}</div>
            <div className="kpi-subtext">{dashboardData.sponsors.pending} pending • {dashboardData.sponsors.approved} approved</div>
          </div>
        </div>

        <div className="kpi-card kpi-reports">
          <div className="kpi-icon">📋</div>
          <div className="kpi-content">
            <h3>Reports</h3>
            <div className="kpi-value">{dashboardData.reports.total}</div>
            <div className="kpi-subtext">{dashboardData.reports.unreviewed} unreviewed • {dashboardData.reports.critical} critical</div>
          </div>
        </div>

        <div className="kpi-card kpi-users">
          <div className="kpi-icon">👥</div>
          <div className="kpi-content">
            <h3>Users</h3>
            <div className="kpi-value">{dashboardData.users.active.toLocaleString()}</div>
            <div className="kpi-subtext">{dashboardData.users.newThisWeek} new this week • {dashboardData.users.banned} banned</div>
          </div>
        </div>

        <div className="kpi-card kpi-system">
          <div className="kpi-icon">⚙️</div>
          <div className="kpi-content">
            <h3>System</h3>
            <div className="kpi-value">{dashboardData.system.status}</div>
            <div className="kpi-subtext">Uptime: {dashboardData.system.uptime}</div>
          </div>
        </div>
      </div>

      {/* Summary Sections */}
      <div className="summary-grid">
        {/* Sponsor Summary */}
        <div className="card summary-card">
          <h3>📊 Sponsor Pipeline</h3>
          <div className="summary-content">
            <div className="summary-item">
              <span className="label">Pending:</span>
              <span className="value pending">{dashboardData.sponsors.pending}</span>
            </div>
            <div className="summary-item">
              <span className="label">Under Review:</span>
              <span className="value review">{dashboardData.sponsors.underReview}</span>
            </div>
            <div className="summary-item">
              <span className="label">Approved:</span>
              <span className="value approved">{dashboardData.sponsors.approved}</span>
            </div>
            <div className="summary-item">
              <span className="label">Rejected:</span>
              <span className="value rejected">{dashboardData.sponsors.rejected}</span>
            </div>
            <div className="summary-item">
              <span className="label">Highest Budget:</span>
              <span className="value">{dashboardData.sponsors.topBudget}</span>
            </div>
          </div>
          <div className="progress-bar">
            <div className="progress-segment approved" style={{width: (dashboardData.sponsors.approved / dashboardData.sponsors.total * 100) + '%'}}></div>
            <div className="progress-segment review" style={{width: (dashboardData.sponsors.underReview / dashboardData.sponsors.total * 100) + '%'}}></div>
            <div className="progress-segment pending" style={{width: (dashboardData.sponsors.pending / dashboardData.sponsors.total * 100) + '%'}}></div>
          </div>
        </div>

        {/* Reports Summary */}
        <div className="card summary-card">
          <h3>🚨 Moderation Status</h3>
          <div className="summary-content">
            <div className="summary-item">
              <span className="label">Total Reports:</span>
              <span className="value">{dashboardData.reports.total}</span>
            </div>
            <div className="summary-item">
              <span className="label">Critical:</span>
              <span className="value critical">{dashboardData.reports.critical}</span>
            </div>
            <div className="summary-item">
              <span className="label">Unreviewed:</span>
              <span className="value warning">{dashboardData.reports.unreviewed}</span>
            </div>
            <div className="summary-item">
              <span className="label">Resolved:</span>
              <span className="value success">{dashboardData.reports.resolved}</span>
            </div>
          </div>
          <div className="recent-list">
            <div className="list-title">Recent Reports</div>
            {dashboardData.reports.recent.map((report, i) => (
              <div key={i} className="list-item">
                <span className={`severity ${report.severity.toLowerCase()}`}>{report.severity}</span>
                <span>{report.type}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Users Summary */}
        <div className="card summary-card">
          <h3>👤 User Activity</h3>
          <div className="summary-content">
            <div className="summary-item">
              <span className="label">Active Users:</span>
              <span className="value">{dashboardData.users.active.toLocaleString()}</span>
            </div>
            <div className="summary-item">
              <span className="label">New This Week:</span>
              <span className="value success">{dashboardData.users.newThisWeek}</span>
            </div>
            <div className="summary-item">
              <span className="label">Flagged:</span>
              <span className="value warning">{dashboardData.users.flagged}</span>
            </div>
            <div className="summary-item">
              <span className="label">Banned:</span>
              <span className="value critical">{dashboardData.users.banned}</span>
            </div>
          </div>
        </div>

        {/* System Health */}
        <div className="card summary-card">
          <h3>🔧 System Health</h3>
          <div className="summary-content">
            <div className="summary-item">
              <span className="label">Status:</span>
              <span className="value success">● {dashboardData.system.status}</span>
            </div>
            <div className="summary-item">
              <span className="label">Uptime:</span>
              <span className="value">{dashboardData.system.uptime}</span>
            </div>
            <div className="summary-item">
              <span className="label">Last Backup:</span>
              <span className="value">{dashboardData.system.lastBackup}</span>
            </div>
          </div>
          <div className="health-indicator">
            <div className="health-bar" style={{width: '99.8%', backgroundColor: '#2ecc71'}}></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
