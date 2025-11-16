import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

function Analytics() {
  // Line chart data - User growth over months
  const userGrowthData = [
    { month: 'Jan', users: 400, activeUsers: 240 },
    { month: 'Feb', users: 520, activeUsers: 380 },
    { month: 'Mar', users: 680, activeUsers: 520 },
    { month: 'Apr', users: 750, activeUsers: 620 },
    { month: 'May', users: 890, activeUsers: 750 },
    { month: 'Jun', users: 1050, activeUsers: 920 },
    { month: 'Jul', users: 1234, activeUsers: 1080 },
  ];

  // Bar chart data - Monthly revenue
  const revenueData = [
    { month: 'Jan', revenue: 12000, expenses: 8000 },
    { month: 'Feb', revenue: 15000, expenses: 9500 },
    { month: 'Mar', revenue: 18000, expenses: 10000 },
    { month: 'Apr', revenue: 21000, expenses: 11500 },
    { month: 'May', revenue: 24000, expenses: 12000 },
    { month: 'Jun', revenue: 27000, expenses: 13000 },
    { month: 'Jul', revenue: 31000, expenses: 14000 },
  ];

  // Pie chart data - User distribution by region
  const regionData = [
    { name: 'North America', value: 45, color: '#3498db' },
    { name: 'Europe', value: 25, color: '#2ecc71' },
    { name: 'Asia', value: 20, color: '#e74c3c' },
    { name: 'Other', value: 10, color: '#f39c12' },
  ];

  // Performance metrics
  const performanceData = [
    { name: 'API Response', value: 95, color: '#2ecc71' },
    { name: 'Database', value: 88, color: '#3498db' },
    { name: 'Frontend', value: 92, color: '#9b59b6' },
    { name: 'Cache Hit', value: 87, color: '#f39c12' },
  ];

  const COLORS = ['#3498db', '#2ecc71', '#e74c3c', '#f39c12'];

  return (
    <>
      <div className="header">
        <h2>Data & Analytics</h2>
      </div>

      {/* Key Metrics */}
      <div className="dashboard-grid">
        <div className="card metric-card">
          <h3>Total Revenue</h3>
          <p className="metric-value">$128,000</p>
          <p className="metric-change">↑ 12.5% from last month</p>
        </div>
        <div className="card metric-card">
          <h3>Conversion Rate</h3>
          <p className="metric-value">3.8%</p>
          <p className="metric-change">↑ 0.3% from last month</p>
        </div>
        <div className="card metric-card">
          <h3>Avg Session Duration</h3>
          <p className="metric-value">4m 32s</p>
          <p className="metric-change">↓ -15s from last month</p>
        </div>
        <div className="card metric-card">
          <h3>Customer Retention</h3>
          <p className="metric-value">94.2%</p>
          <p className="metric-change">↑ 2.1% from last month</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-container">
        {/* User Growth Chart */}
        <div className="card chart-card">
          <h3>User Growth Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#3498db"
                strokeWidth={2}
                name="Total Users"
              />
              <Line
                type="monotone"
                dataKey="activeUsers"
                stroke="#2ecc71"
                strokeWidth={2}
                name="Active Users"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Chart */}
        <div className="card chart-card">
          <h3>Monthly Revenue vs Expenses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="revenue" fill="#2ecc71" name="Revenue" />
              <Bar dataKey="expenses" fill="#e74c3c" name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Charts */}
      <div className="charts-container">
        {/* Regional Distribution */}
        <div className="card chart-card">
          <h3>User Distribution by Region</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={regionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {regionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Performance Metrics */}
        <div className="card chart-card">
          <h3>System Performance Metrics</h3>
          <div className="performance-metrics">
            {performanceData.map((metric, index) => (
              <div key={index} className="metric-bar">
                <div className="metric-label">
                  <span>{metric.name}</span>
                  <span className="metric-percent">{metric.value}%</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${metric.value}%`,
                      backgroundColor: metric.color,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Data Table */}
      <div className="card data-table-card">
        <h3>Recent Activity</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Event Type</th>
              <th>User ID</th>
              <th>Action</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2024-11-16</td>
              <td>Login</td>
              <td>USER-1234</td>
              <td>Successful Authentication</td>
              <td><span className="status success">Success</span></td>
            </tr>
            <tr>
              <td>2024-11-16</td>
              <td>Purchase</td>
              <td>USER-5678</td>
              <td>Order #ORD-98765</td>
              <td><span className="status success">Success</span></td>
            </tr>
            <tr>
              <td>2024-11-16</td>
              <td>API Call</td>
              <td>USER-9012</td>
              <td>Data Sync</td>
              <td><span className="status success">Success</span></td>
            </tr>
            <tr>
              <td>2024-11-16</td>
              <td>Error</td>
              <td>USER-3456</td>
              <td>Payment Failed</td>
              <td><span className="status error">Failed</span></td>
            </tr>
            <tr>
              <td>2024-11-16</td>
              <td>Export</td>
              <td>USER-7890</td>
              <td>CSV Export</td>
              <td><span className="status success">Success</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Analytics;
