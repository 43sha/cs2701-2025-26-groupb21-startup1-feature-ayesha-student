import React, { useState } from "react";
import ProgressTable from "../../components/Student/ProgressTable.jsx";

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
    <div className="p-6 bg-white rounded-xl shadow-lg">
      <h2 className="text-4xl font-extrabold text-gray-900 mb-8 border-b pb-3 text-center">
        Progress Tracker
      </h2>

      <p className="text-purple-800 text-center">
        Visualizations and stats on student activity and achievements.
      </p>
      <ProgressTable applications={assignments} />
    </div>
  );
};

export default ProgressPage;
