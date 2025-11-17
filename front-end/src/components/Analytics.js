import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// Analytics focused on sponsor funding for student projects
function Analytics() {
  // ==================== FUNDS OVER TIME ====================
  const fundsOverTime = [
    { month: 'Jan', funds: 8000 },
    { month: 'Feb', funds: 12000 },
    { month: 'Mar', funds: 17000 },
    { month: 'Apr', funds: 24000 },
    { month: 'May', funds: 30000 },
    { month: 'Jun', funds: 42000 },
    { month: 'Jul', funds: 51000 },
  ];

  // ==================== TOP 5 PROJECT CATEGORIES ====================
  const topCategories = [
    { category: 'AI/ML', totalFunds: 52000, projectsCount: 8, avgGrant: 6500 },
    { category: 'EdTech', totalFunds: 45000, projectsCount: 12, avgGrant: 3750 },
    { category: 'Sustainability', totalFunds: 36000, projectsCount: 7, avgGrant: 5143 },
    { category: 'Health', totalFunds: 28000, projectsCount: 6, avgGrant: 4667 },
    { category: 'FinTech', totalFunds: 18000, projectsCount: 4, avgGrant: 4500 },
  ];

  // ==================== USER GROWTH & ENGAGEMENT ====================
  const userGrowthData = [
    { month: 'Jan', newDonors: 15, activeDonors: 45, activeStudents: 22, sessions: 140 },
    { month: 'Feb', newDonors: 22, activeDonors: 62, activeStudents: 35, sessions: 210 },
    { month: 'Mar', newDonors: 28, activeDonors: 85, activeStudents: 48, sessions: 290 },
    { month: 'Apr', newDonors: 35, activeDonors: 112, activeStudents: 65, sessions: 380 },
    { month: 'May', newDonors: 42, activeDonors: 145, activeStudents: 88, sessions: 480 },
    { month: 'Jun', newDonors: 38, activeDonors: 172, activeStudents: 115, sessions: 560 },
    { month: 'Jul', newDonors: 45, activeDonors: 210, activeStudents: 148, sessions: 680 },
  ];

  // ==================== MONTHLY TRANSACTIONS ====================
  const monthlyTransactions = [
    { month: 'Jan', grantsCount: 8, totalAmount: 18000, approved: 6, pending: 1, rejected: 1 },
    { month: 'Feb', grantsCount: 12, totalAmount: 25000, approved: 10, pending: 1, rejected: 1 },
    { month: 'Mar', grantsCount: 15, totalAmount: 32000, approved: 12, pending: 2, rejected: 1 },
    { month: 'Apr', grantsCount: 18, totalAmount: 42000, approved: 15, pending: 2, rejected: 1 },
    { month: 'May', grantsCount: 22, totalAmount: 54000, approved: 18, pending: 3, rejected: 1 },
    { month: 'Jun', grantsCount: 20, totalAmount: 48000, approved: 16, pending: 3, rejected: 1 },
    { month: 'Jul', grantsCount: 24, totalAmount: 62000, approved: 20, pending: 3, rejected: 1 },
  ];

  // ==================== DONOR DISTRIBUTION BY TYPE ====================
  const donorType = [
    { name: 'Corporate', value: 55, color: '#3498db' },
    { name: 'Alumni', value: 20, color: '#2ecc71' },
    { name: 'Grants', value: 15, color: '#e74c3c' },
    { name: 'Individual', value: 10, color: '#f39c12' },
  ];

  // ==================== CHANNEL BREAKDOWN ====================
  const channelBreakdown = [
    { month: 'Jan', events: 3200, campaigns: 2800, direct: 2000 },
    { month: 'Feb', events: 4500, campaigns: 3800, direct: 3700 },
    { month: 'Mar', events: 5800, campaigns: 5200, direct: 6000 },
    { month: 'Apr', events: 7200, campaigns: 8000, direct: 8800 },
    { month: 'May', events: 9500, campaigns: 10000, direct: 10500 },
    { month: 'Jun', events: 8800, campaigns: 12000, direct: 12200 },
    { month: 'Jul', events: 12000, campaigns: 14000, direct: 13000 },
  ];

  // ==================== FUNDING FUNNEL ====================
  const fundingFunnel = [
    { stage: 'Applications', count: 450, color: '#3498db' },
    { stage: 'Shortlisted', count: 180, color: '#9b59b6' },
    { stage: 'Approved', count: 85, color: '#2ecc71' },
    { stage: 'Funded', count: 48, color: '#f39c12' },
  ];

  // ==================== SPONSOR ACTIVITY & RETENTION ====================
  const sponsorRetention = [
    { month: 'Jan', newSponsors: 12, repeatSponsors: 5, avgDonation: 667 },
    { month: 'Feb', newSponsors: 18, repeatSponsors: 10, avgDonation: 694 },
    { month: 'Mar', newSponsors: 22, repeatSponsors: 16, avgDonation: 773 },
    { month: 'Apr', newSponsors: 28, repeatSponsors: 25, avgDonation: 750 },
    { month: 'May', newSponsors: 35, repeatSponsors: 38, avgDonation: 810 },
    { month: 'Jun', newSponsors: 30, repeatSponsors: 52, avgDonation: 800 },
    { month: 'Jul', newSponsors: 38, repeatSponsors: 68, avgDonation: 838 },
  ];

  // ==================== TOP PROJECTS (LEADERBOARD) ====================
  const topProjects = [
    { name: 'SmartTutor', funds: 15000 },
    { name: 'HealthTrack', funds: 12500 },
    { name: 'GreenGrow', funds: 9800 },
    { name: 'VisionAI', funds: 8600 },
  ];

  // ==================== RECENT GRANTS TABLE ====================
  const recentGrants = [
    { date: '2025-11-16', project: 'SmartTutor', student: 'Aisha K', amount: 5000, status: 'Approved' },
    { date: '2025-11-15', project: 'HealthTrack', student: 'Tom B', amount: 3000, status: 'Approved' },
    { date: '2025-11-14', project: 'GreenGrow', student: 'Liu Y', amount: 2500, status: 'Pending' },
    { date: '2025-11-13', project: 'VisionAI', student: 'Maria R', amount: 4000, status: 'Approved' },
    { date: '2025-11-12', project: 'OpenLab', student: 'Noah C', amount: 1500, status: 'Rejected' },
  ];

  return (
    <>
      <div className="header">
        <h2>Funding Analytics — Sponsors & Student Projects</h2>
      </div>

      {/* ============ SUMMARY METRICS ============ */}
      <div className="dashboard-grid">
        <div className="card metric-card">
          <h3>Total Funds Raised</h3>
          <p className="metric-value">$205,800</p>
          <p className="metric-change">↑ 18% since last quarter</p>
        </div>
        <div className="card metric-card">
          <h3>Active Donors</h3>
          <p className="metric-value">312</p>
          <p className="metric-change">↑ 6% MoM</p>
        </div>
        <div className="card metric-card">
          <h3>Projects Funded</h3>
          <p className="metric-value">48</p>
          <p className="metric-change">↑ 12% since last period</p>
        </div>
        <div className="card metric-card">
          <h3>Avg Grant Size</h3>
          <p className="metric-value">$4,287</p>
          <p className="metric-change">—</p>
        </div>
      </div>

      {/* ============ 1. FUNDS OVER TIME (Line Chart) ============ */}
      <div className="card chart-card full-width">
        <h3>Funds Raised Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={fundsOverTime}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
            <Legend />
            <Line type="monotone" dataKey="funds" stroke="#2ecc71" strokeWidth={3} name="Total Funds" dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* ============ 2. TOP 5 PROJECT CATEGORIES (Bar Chart + Table) ============ */}
      <div className="charts-container">
        <div className="card chart-card">
          <h3>Top 5 Project Categories by Funding</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topCategories} layout="vertical" margin={{ left: 100 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="category" type="category" width={95} />
              <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
              <Bar dataKey="totalFunds" fill="#3498db" name="Total Funds" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3>Category Details</h3>
          <table className="data-table compact-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Funds</th>
                <th>Projects</th>
                <th>Avg Grant</th>
              </tr>
            </thead>
            <tbody>
              {topCategories.map((cat, idx) => (
                <tr key={idx}>
                  <td>{cat.category}</td>
                  <td>${cat.totalFunds.toLocaleString()}</td>
                  <td>{cat.projectsCount}</td>
                  <td>${cat.avgGrant.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ============ 3. USER GROWTH & ENGAGEMENT (Area Chart with Multiple Lines) ============ */}
      <div className="card chart-card full-width">
        <h3>User Growth & Engagement Trends</h3>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={userGrowthData}>
            <defs>
              <linearGradient id="colorActiveDonors" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3498db" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#3498db" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorActiveStudents" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2ecc71" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#2ecc71" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#e74c3c" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#e74c3c" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Area yAxisId="left" type="monotone" dataKey="activeDonors" stroke="#3498db" fillOpacity={1} fill="url(#colorActiveDonors)" name="Active Donors" />
            <Area yAxisId="left" type="monotone" dataKey="activeStudents" stroke="#2ecc71" fillOpacity={1} fill="url(#colorActiveStudents)" name="Active Students" />
            <Line yAxisId="right" type="monotone" dataKey="sessions" stroke="#e74c3c" strokeWidth={2} name="Sessions" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* ============ 4. MONTHLY TRANSACTIONS (Stacked Bar + Line Overlay) ============ */}
      <div className="card chart-card full-width">
        <h3>Monthly Grants: Status Breakdown & Total Amount</h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={monthlyTransactions}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="approved" stackId="status" fill="#2ecc71" name="Approved" />
            <Bar yAxisId="left" dataKey="pending" stackId="status" fill="#f39c12" name="Pending" />
            <Bar yAxisId="left" dataKey="rejected" stackId="status" fill="#e74c3c" name="Rejected" />
            <Line yAxisId="right" type="monotone" dataKey="totalAmount" stroke="#2c3e50" strokeWidth={3} name="Total Amount" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ============ 5. CHANNEL BREAKDOWN (Stacked Area Chart) ============ */}
      <div className="card chart-card full-width">
        <h3>Funding Sources by Channel (Monthly)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={channelBreakdown}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
            <Legend />
            <Area type="monotone" dataKey="events" stackId="1" stroke="#3498db" fill="#3498db" name="Events" />
            <Area type="monotone" dataKey="campaigns" stackId="1" stroke="#2ecc71" fill="#2ecc71" name="Campaigns" />
            <Area type="monotone" dataKey="direct" stackId="1" stroke="#9b59b6" fill="#9b59b6" name="Direct" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* ============ 6. FUNDING FUNNEL (Custom Funnel Visualization) ============ */}
      <div className="charts-container">
        <div className="card">
          <h3>Funding Funnel: Application → Funded</h3>
          <div className="funnel-container">
            {fundingFunnel.map((stage, idx) => {
              const width = (stage.count / fundingFunnel[0].count) * 100;
              const conversionRate = idx === 0 ? '100%' : ((stage.count / fundingFunnel[idx - 1].count) * 100).toFixed(0) + '%';
              return (
                <div key={idx} className="funnel-stage" style={{ width: `${width}%` }}>
                  <div className="funnel-bar" style={{ backgroundColor: stage.color }}>
                    <span className="funnel-label">{stage.stage}</span>
                    <span className="funnel-count">{stage.count}</span>
                    <span className="funnel-conversion">{conversionRate}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============ 7. DONOR DISTRIBUTION BY TYPE (Pie Chart) ============ */}
        <div className="card chart-card">
          <h3>Donor Distribution by Type</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={donorType}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={90}
                dataKey="value"
              >
                {donorType.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ============ 8. SPONSOR ACTIVITY & RETENTION (Line Chart with Dual Axes) ============ */}
      <div className="card chart-card full-width">
        <h3>Sponsor Activity & Retention (New vs Repeat)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={sponsorRetention}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="newSponsors" stroke="#3498db" strokeWidth={2} name="New Sponsors" dot={{ r: 4 }} />
            <Line yAxisId="left" type="monotone" dataKey="repeatSponsors" stroke="#2ecc71" strokeWidth={2} name="Repeat Sponsors" dot={{ r: 4 }} />
            <Line yAxisId="right" type="monotone" dataKey="avgDonation" stroke="#e74c3c" strokeWidth={2} strokeDasharray="5 5" name="Avg Donation" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* ============ 9. TOP FUNDED PROJECTS (Leaderboard) ============ */}
      <div className="card">
        <h3>Top Funded Projects</h3>
        <div className="leaderboard">
          {topProjects.map((p, i) => (
            <div key={i} className="leader-row">
              <div className="leader-rank">#{i + 1}</div>
              <div className="leader-name">{p.name}</div>
              <div className="leader-value">${p.funds.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ============ 10. RECENT GRANTS TABLE ============ */}
      <div className="card data-table-card">
        <h3>Recent Grants</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Project</th>
              <th>Student</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recentGrants.map((r, idx) => (
              <tr key={idx}>
                <td>{r.date}</td>
                <td>{r.project}</td>
                <td>{r.student}</td>
                <td>${r.amount.toLocaleString()}</td>
                <td>
                  <span className={`status ${r.status === 'Approved' ? 'success' : r.status === 'Rejected' ? 'error' : 'pending'}`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Analytics;
