import React, { useState } from "react";
import ProgressTable from "../components/ProgressTable.jsx";
import "./ProgressPage.css";

const ProgressPage = () => {
  // Data state is correctly named 'assignments'
  const [assignments, setAssignments] = useState([
    //dummy data for the progress tracker
    {
      id: 1,
      name: "Startup Pitch",
      status: "Accepted", // Use statuses that match the CSS classes for colors
      infoAction: "message sponsor",
    },
    {
      id: 2,
      name: "Database Design",
      status: "In Progress",
      infoAction: "find opportunities",
    },
    {
      id: 3,
      name: "Frontend Mockup",
      status: "Rejected",
      infoAction: "reapply",
    },
    {
      id: 4,
      name: "Final Thesis",
      status: "Application Closed",
      infoAction: "review deadline",
    },
  ]);

  return (
    <div className="progress-container">
      <h2 className="progress-header">
        Progress Tracker
      </h2>

      <p className="progress-description">
        Visualizations and stats on student activity and achievements.
      </p>
      <ProgressTable applications={assignments} />
    </div>
  );
};

export default ProgressPage;