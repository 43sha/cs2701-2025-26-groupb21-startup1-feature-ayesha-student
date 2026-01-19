import "./Dashboard.css";
import { useState } from "react";
import AnalyticsButton from "../../components/Organisation/AnalyticsButton";

function Dashboard() {
  
  const [showAnalytics, setShowAnalytics] = useState(false);

  // Dummy post data (later this will come from backend)
  const posts = [
    { title: "AI Innovation Grant", deadline: "2025-11-28" },
    { title: "Green Energy Research Fund", deadline: "2025-12-02" },
    { title: "Robotics Testing Opportunity", deadline: "2025-12-10" }
  ];

  // Calculate deadlines within 5 days
  const today = new Date();

  const upcomingDeadlines = posts
    .map(post => {
      const deadlineDate = new Date(post.deadline);
      const diffTime = deadlineDate - today;
      const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      return { ...post, daysLeft };
    })
    .filter(post => post.daysLeft > 0 && post.daysLeft <= 5);


  return (
    <div className="dashboard-container">

      {/* ---- Title and Welcome text ---- */}
      <div className="dashboard-header">
        <div className="dashboard-text">
          <h1>Hello, FinTech Corp!</h1>
          <p>Welcome back to your Dashboard</p>
        </div>

        {/* ---- Analytics Button ---- */}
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
          <h2>£25,000</h2>
          <p>Funds Allocated</p>
        </div>

        <div className="stat-card orange">
          <h2>11</h2>
          <p>Projects Funded</p>
        </div>
      </div>

      {/* ---- Recent Activity + Upcoming Deadlines ---- */}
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

        {/* ---- Upcoming Deadlines ---- */}
        <div className="upcoming-deadlines">
          <h2>Upcoming Deadlines</h2>

          <ul>
            {upcomingDeadlines.length > 0 ? (
              upcomingDeadlines.map((item, index) => (
                <li key={index}>
                  <strong>{item.title}</strong>
                  <span className="deadline-date">
                    {new Date(item.deadline).toLocaleDateString()}
                  </span>
                  <span className="days-left">
                    {item.daysLeft} days left
                  </span>
                </li>
              ))
            ) : (
              <p className="no-deadlines">No deadlines in the next 5 days 🎉</p>
            )}
          </ul>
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
