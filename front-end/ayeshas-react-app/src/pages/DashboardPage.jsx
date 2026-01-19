import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import React, { useState } from "react";
import "./DashboardPage.css";

const StatCard = ({ title, value, icon, color }) => (
  <div className={`stat-card stat-card-${color}`}>
    <div className="stat-card-content">
      <div>
        <p className="stat-title">{title}</p>
        <p className="stat-value">
          {title === "Applications Submitted" ||
          title === "New Opportunities" ? (
            <span className="default-value">{value}</span>
          ) : (
            value
          )}

          {title === "Applications Submitted" && (
            <span className="hover-text hover-text-indigo">
              Create New Post
            </span>
          )}

          {title === "New Opportunities" && (
            <span className="hover-text hover-text-blue">
              View Opportunities
            </span>
          )}
        </p>
      </div>
      <div className={`stat-icon stat-icon-${color}`}>
        {icon}
      </div>
    </div>
  </div>
);

const TaskItem = ({ title, status, deadline, priority }) => {
  const statusClass = status === "Completed" ? "status-completed" : "status-pending";
  const priorityClass = priority === "High" ? "priority-high" : "priority-low";

  return (
    <li className="task-item">
      <div className="task-info">
        <div className={`priority-dot ${priorityClass}`}></div>
        <div>
          <p className="task-title">{title}</p>
          <p className="task-deadline">Deadline: {deadline}</p>
        </div>
      </div>
      <span className={`task-status ${statusClass}`}>
        {status}
      </span>
    </li>
  );
};

const DashboardPage = () => {
  const [showNotifications, setShowNotifications] = React.useState(false);

  const notifications = [
    {
      id: 1,
      company: "Tech Innovations Corp",
      message: "Your application has been reviewed!",
    },
    {
      id: 2,
      company: "Global Data Solutions",
      message: "New opportunity posted for you!",
    },
  ];

  const studentName = "Ayesha Ali";

  const stats = [
    {
      title: "Applications Submitted",
      value: "7",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="icon"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
      ),
      color: "indigo",
    },
    {
      title: "Funding Secured (Est.)",
      value: "$12,500",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="icon"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      color: "green",
    },
    {
      title: "Upcoming Deadlines",
      value: "3",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="icon"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
      color: "red",
    },
    {
      title: "New Opportunities",
      value: "15+",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="icon"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      color: "blue",
    },
  ];

  const tasks = [
    {
      title: "Complete Essay for TechCorp",
      status: "Pending",
      deadline: "Oct 25",
      priority: "High",
    },
    {
      title: "Request Transcript from School",
      status: "Pending",
      deadline: "Oct 15",
      priority: "Medium",
    },
    {
      title: "Review Sponsor Contract",
      status: "Pending",
      deadline: "Nov 1",
      priority: "High",
    },
    {
      title: "Send Thank You Note to Mentor",
      status: "Completed",
      deadline: "Sep 30",
      priority: "Low",
    },
  ];

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-header">
        Student Dashboard
      </h1>

      <div className="welcome-banner">
        <h2 className="welcome-title">Welcome back, {studentName}!</h2>
        <p className="welcome-text">
          You have 3 critical deadlines approaching. Keep up the great work!
        </p>

        <div className="banner-actions">
          <Link to="/opportunities">
            <button className="view-opportunities-btn">
              View Opportunities
            </button>
          </Link>

          <div className="notification-wrapper">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="notification-btn"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="icon"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>

              {notifications.length > 0 && (
                <span className="notification-dot"></span>
              )}
            </button>

            {showNotifications && (
              <div className="notification-dropdown">
                <div className="notification-content">
                  {notifications.length === 0 ? (
                    <p className="no-notifications">
                      You have no notifications.
                    </p>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className="notification-item"
                      >
                        <p className="notification-company">
                          {notif.company}
                        </p>
                        <p className="notification-message">{notif.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => {
          if (stat.title === "New Opportunities") {
            return (
              <Link to="/opportunities" key={index}>
                <div className="stat-link">
                  <StatCard {...stat} />
                </div>
              </Link>
            );
          }

          if (stat.title === "Applications Submitted") {
            return (
              <Link to="/create-post" key={index}>
                <div className="stat-link">
                  <StatCard {...stat} />
                </div>
              </Link>
            );
          }

          return <StatCard key={index} {...stat} />;
        })}
      </div>

      <div className="content-grid">
        <div className="tasks-section">
          <h3 className="section-title">
            Upcoming Tasks & Deadlines
          </h3>
          <ul className="task-list">
            {tasks
              .filter((t) => t.status !== "Completed")
              .map((task, index) => (
                <TaskItem key={index} {...task} />
              ))}
          </ul>
          <Link to="/progress">
            <button className="view-all-btn">
              View All Tasks
            </button>
          </Link>
        </div>

        <div className="progress-section">
          <h3 className="section-title">
            Quick Progress
          </h3>
          <div className="progress-cards">
            <div className="progress-card progress-card-blue">
              <p className="progress-label">Profile Completion</p>
              <div className="progress-bar-bg">
                <div
                  className="progress-bar-fill progress-bar-blue"
                  style={{ width: "85%" }}
                ></div>
              </div>
              <p className="progress-text progress-text-blue">85% Complete</p>
            </div>

            <div className="progress-card progress-card-purple">
              <p className="progress-label">
                Mentor Match Status
              </p>
              <p className="progress-text progress-text-purple">
                <span className="progress-bold">Pending Review</span> by 2 Sponsors
              </p>
            </div>

            <div className="progress-card progress-card-yellow">
              <p className="progress-label">
                Financial Documents
              </p>
              <p className="progress-text progress-text-yellow">
                2 items need renewal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;