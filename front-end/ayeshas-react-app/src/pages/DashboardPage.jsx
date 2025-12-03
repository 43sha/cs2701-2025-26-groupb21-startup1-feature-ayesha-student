import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import React, { useState } from "react";

const StatCard = ({ title, value, icon, color }) => (
  <div
    className={`p-6 bg-white rounded-2xl shadow-xl border-l-4 border-${color}-500 transition duration-300 hover:shadow-2xl`}
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-3xl font-extrabold text-gray-900 mt-1">
          {/* Default value hidden on hover for certain cards */}
          {title === "Applications Submitted" ||
          title === "New Opportunities" ? (
            <span className="group-hover:hidden">{value}</span>
          ) : (
            value
          )}

          {/* Hover replacement for Applications Submitted */}
          {title === "Applications Submitted" && (
            <span className="hidden group-hover:inline text-indigo-600">
              Create New Post
            </span>
          )}

          {/* Hover replacement for New Opportunities */}
          {title === "New Opportunities" && (
            <span className="hidden group-hover:inline text-blue-600">
              View Opportunities
            </span>
          )}
        </p>
      </div>
      <div className={`p-3 rounded-full bg-${color}-100 text-${color}-600`}>
        {icon}
      </div>
    </div>
  </div>
);

// Task Component for Recent Activity
const TaskItem = ({ title, status, deadline, priority }) => {
  const statusClasses =
    status === "Completed"
      ? "bg-green-100 text-green-700"
      : "bg-yellow-100 text-yellow-700";
  const priorityClasses = priority === "High" ? "bg-red-500" : "bg-blue-500";

  return (
    <li className="flex justify-between items-center p-4 bg-gray-50 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition duration-150">
      <div className="flex items-center space-x-3">
        <div className={`w-2 h-2 rounded-full ${priorityClasses}`}></div>
        <div>
          <p className="font-medium text-gray-800">{title}</p>
          <p className="text-xs text-gray-500">Deadline: {deadline}</p>
        </div>
      </div>
      <span
        className={`px-3 py-1 text-xs font-semibold rounded-full ${statusClasses}`}
      >
        {status}
      </span>
    </li>
  );
};

// Main Dashboard Component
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
  // Hardcoded Data
  const studentName = "Ayesha Ali";

  const stats = [
    {
      title: "Applications Submitted",
      value: "7",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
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
          className="h-6 w-6"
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
          className="h-6 w-6"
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
          className="h-6 w-6"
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
    // Added px-4 (padding left/right) for margin on smaller screens
    <div className="min-h-full pb-10 px-4">
      {/* Main Header */}
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 border-b pb-3 text-center">
        Student Dashboard
      </h1>

      {/* Welcome banner */}
      <div className="bg-indigo-600 text-white p-6 rounded-2xl shadow-xl mb-8">
        <h2 className="text-3xl font-bold">Welcome back, {studentName}!</h2>
        <p className="mt-1 text-indigo-200">
          You have 3 critical deadlines approaching. Keep up the great work!
        </p>

        <div className="mt-4 flex justify-between items-center">
          {/* View opportunities button */}
          <Link to="/opportunities">
            <button className="bg-white text-indigo-600 font-semibold py-2 px-4 rounded-full shadow-md hover:bg-indigo-50 transition duration-200">
              View Opportunities
            </button>
          </Link>

          {/* Notifications bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-full hover:bg-gray-200 transition duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-white"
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

              {/* Red dot for new notifications */}
              {notifications.length > 0 && (
                <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
              )}
            </button>

            {/* Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-64 bg-white shadow-lg rounded-lg border border-gray-200 z-50">
                <div className="p-3">
                  {notifications.length === 0 ? (
                    <p className="text-sm text-gray-500">
                      You have no notifications.
                    </p>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className="mb-2 last:mb-0 p-2 rounded hover:bg-gray-100 cursor-pointer"
                      >
                        <p className="text-sm font-medium text-gray-800">
                          {notif.company}
                        </p>
                        <p className="text-xs text-gray-500">{notif.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          //when user clicks new opportunities they are redirected to opportunities page
          if (stat.title === "New Opportunities") {
            return (
              <Link to="/opportunities" key={index}>
                <div className="cursor-pointer group">
                  <StatCard {...stat} />
                </div>
              </Link>
            );
          }

          if (stat.title === "Applications Submitted") {
            return (
              //when the user clicks application submitted they are promted to make a new post
              <Link to="/create-post" key={index}>
                <div className="cursor-pointer group">
                  <StatCard {...stat} />
                </div>
              </Link>
            );
          }

          return <StatCard key={index} {...stat} />;
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upcoming Tasks Section (2/3 width on large screens) */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-xl">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Upcoming Tasks & Deadlines
          </h3>
          <ul className="space-y-3">
            {tasks
              .filter((t) => t.status !== "Completed")
              .map((task, index) => (
                <TaskItem key={index} {...task} />
              ))}
          </ul>
          <Link to="/progress">
            <button className="mt-6 w-full text-indigo-600 font-medium py-2 border border-indigo-200 rounded-lg hover:bg-indigo-50 transition duration-200">
              View All Tasks
            </button>
          </Link>
        </div>

        {/* Quick Links / Progress Overview (1/3 width on large screens) */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-xl">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Quick Progress
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="font-semibold text-blue-700">Profile Completion</p>
              <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                <div
                  className="bg-blue-600 h-2.5 rounded-full"
                  style={{ width: "85%" }}
                ></div>
              </div>
              <p className="text-sm text-blue-500 mt-1">85% Complete</p>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <p className="font-semibold text-purple-700">
                Mentor Match Status
              </p>
              <p className="text-sm text-purple-500 mt-1">
                <span className="font-bold">Pending Review</span> by 2 Sponsors
              </p>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="font-semibold text-yellow-700">
                Financial Documents
              </p>
              <p className="text-sm text-yellow-500 mt-1">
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
