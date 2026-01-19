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
      topBudget: '$200,000',
      avgBudget: '$71,000',
      totalFunded: '$355,000'
    },
    reports: {
      total: 25,
      unreviewed: 8,
      critical: 3,
      resolved: 12,
      thisWeek: 7,
      avgResolutionTime: '2.5 days',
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
      newThisWeek: 45,
      retention: '94.2%',
      avgSessionTime: '18 min',
      topCountry: 'United Kingdom'
    },
    analytics: {
      conversionRate: '8.3%',
      bounceRate: '12.5%',
      averageValue: '$4,250',
      engagementScore: '7.8/10',
      topReferrer: 'Direct',
      peakHour: '2-3 PM'
    },
    trending: [
      { name: 'Computer Science', count: 3, trend: 'up' },
      { name: 'Engineering', count: 2, trend: 'up' },
      { name: 'Business', count: 1, trend: 'stable' }
    ]
  });

  return (
    <>
      <div className="header">
        <h2>Dashboard Overview</h2>
        <p className="timestamp">Last updated: {new Date().toLocaleString()}</p>
      </div>

      {/* === Top KPI Cards === */}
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

        <div className="kpi-card kpi-analytics">
          <div className="kpi-icon">📊</div>
          <div className="kpi-content">
            <h3>Conversion</h3>
            <div className="kpi-value">{dashboardData.analytics.conversionRate}</div>
            <div className="kpi-subtext">Engagement: {dashboardData.analytics.engagementScore}</div>
          </div>
        </div>
      </div>

      {/* === Summary Sections === */}
      <div className="summary-grid">
        {/* === Sponsor Summary === */}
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

        {/* === Reports Summary === */}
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

        {/* === Users Summary === */}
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
              <span className="label">Retention Rate:</span>
              <span className="value success">{dashboardData.users.retention}</span>
            </div>
            <div className="summary-item">
              <span className="label">Avg Session:</span>
              <span className="value">{dashboardData.users.avgSessionTime}</span>
            </div>
            <div className="summary-item">
              <span className="label">Top Country:</span>
              <span className="value">{dashboardData.users.topCountry}</span>
            </div>
          </div>
        </div>

        {/* === Analytics Performance === */}
        <div className="card summary-card">
          <h3>📈 Performance Metrics</h3>
          <div className="summary-content">
            <div className="summary-item">
              <span className="label">Conversion Rate:</span>
              <span className="value success">{dashboardData.analytics.conversionRate}</span>
            </div>
            <div className="summary-item">
              <span className="label">Bounce Rate:</span>
              <span className="value warning">{dashboardData.analytics.bounceRate}</span>
            </div>
            <div className="summary-item">
              <span className="label">Engagement Score:</span>
              <span className="value">{dashboardData.analytics.engagementScore}</span>
            </div>
            <div className="summary-item">
              <span className="label">Average Value:</span>
              <span className="value">{dashboardData.analytics.averageValue}</span>
            </div>
            <div className="summary-item">
              <span className="label">Peak Hour:</span>
              <span className="value">{dashboardData.analytics.peakHour}</span>
            </div>
          </div>
        </div>

        {/* === Sponsor Insights === */}
        <div className="card summary-card">
          <h3>💼 Sponsor Insights</h3>
          <div className="summary-content">
            <div className="summary-item">
              <span className="label">Total Sponsors:</span>
              <span className="value">{dashboardData.sponsors.total}</span>
            </div>
            <div className="summary-item">
              <span className="label">Total Funded:</span>
              <span className="value success">{dashboardData.sponsors.totalFunded}</span>
            </div>
            <div className="summary-item">
              <span className="label">Average Budget:</span>
              <span className="value">{dashboardData.sponsors.avgBudget}</span>
            </div>
            <div className="summary-item">
              <span className="label">Highest Budget:</span>
              <span className="value">{dashboardData.sponsors.topBudget}</span>
            </div>
            <div className="summary-item">
              <span className="label">Pending Approvals:</span>
              <span className="value warning">{dashboardData.sponsors.pending}</span>
            </div>
          </div>
        </div>

        {/* === Trending Focus Areas === */}
        <div className="card summary-card">
          <h3>🎯 Trending Focus Areas</h3>
          <div className="summary-content">
            {dashboardData.trending.map((area, i) => (
              <div key={i} className="summary-item">
                <span className="label">{area.name}:</span>
                <div className="trend-item">
                  <span className="value">{area.count} sponsors</span>
                  <span className={`trend-indicator ${area.trend}`}>{area.trend === 'up' ? '📈' : '➡️'}</span>
                </div>
              </div>
            ))}
            <div className="summary-item">
              <span className="label">Avg Resolution:</span>
              <span className="value success">{dashboardData.reports.avgResolutionTime}</span>
            </div>
            <div className="summary-item">
              <span className="label">Reports This Week:</span>
              <span className="value">{dashboardData.reports.thisWeek}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
