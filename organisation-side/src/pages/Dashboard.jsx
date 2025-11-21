import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard-container">
      <h1>Hello, FinTech Corp!</h1>
      <p>Welcome back to your Dashboard</p>

      {/* ---- TOP STATS ---- */}
      <div className="stats-row">
        <div className="stat-card blue">
          <h2>8</h2>
          <p>Total Posts</p>
        </div>

        <div className="stat-card green">
          <h2>42</h2>
          <p>Total Applications Received</p>
        </div>

        <div className="stat-card purple">
          <h2>$25,000</h2>
          <p>Funds Allocated</p>
        </div>

        <div className="stat-card orange">
          <h2>11</h2>
          <p>Projects Funded</p>
        </div>
      </div>

      {/* ---- RECENT ACTIVITY + QUICK ACCESS ---- */}
      <div className="bottom-section">

        {/* Recent Activity */}
        <div className="recent-activity">
          <h2>Recent Activity</h2>
          <ul>
            <li>
              <strong>Application approved</strong> for “Renewable Energy Initiative”
              <span className="time">1 hour ago</span>
            </li>

            <li>
              <strong>New Application received:</strong> “AI Healthcare Platform”
              <span className="time">3 hours ago</span>
            </li>

            <li>
              <strong>Post created:</strong> “Smart City Infrastructure.”
              <span className="time">1 day ago</span>
            </li>
          </ul>
        </div>

        {/* Quick Access */}
        <div className="quick-access">
          <h2>Quick Access</h2>

          <div className="quick-buttons">
            <button>Opportunities</button>
            <button>Messages</button>
            <button>Fund Tracker</button>
            <button>Settings</button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
