import "./Dashboard.css";
import { useState } from "react";
import AnalyticsButton from "../components/AnalyticsButton";

function Dashboard() {
  
  const [showAnalytics, setShowAnalytics] = useState(false);

  return (
    <div className="dashboard-container">

      {/* ---- Title and Welcome text ---- */}
      <div className="dashboard-header">
        <div>
          <h1>Hello, FinTech Corp!</h1>
          <p>Welcome back to your Dashboard</p>
        </div>
      
      {/* ---- View Analytics Button ---- */}
      <button
        className="analytics-btn"
        onClick={() => setShowAnalytics(true)}
      >
        View Analytics
      </button>
    </div>

      {/* ---- Top Stats ---- */}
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

      {/* ---- Recent Activity + Quick Access ---- */}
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

      {/* ---- Analytics PopUp ---- */}
      {showAnalytics && (
        <AnalyticsButton close={() => setShowAnalytics(false)} />
      )}
    </div>
  );
}

export default Dashboard;
