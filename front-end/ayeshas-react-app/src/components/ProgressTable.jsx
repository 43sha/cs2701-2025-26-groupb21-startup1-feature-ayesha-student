import React from "react";
import { Link } from "react-router-dom";
// Function to return the correct CSS class for coloring the status column
const getStatusColor = (status) => {
  switch (status.toLowerCase()) {
    case "accepted":
      return "status-accepted"; // Green
    case "in progress":
      return "status-in-progress"; // Orange
    case "rejected":
      return "status-rejected"; // Red
    case "application closed":
      return "status-closed"; // Purple
    default:
      return "";
  }
};

// Component receives the data as the 'applications' prop
const ProgressTable = ({ applications }) => {
  return (
    <div className="progress-table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Post title</th>
            <th>progress</th>
            <th>info</th>
          </tr>
        </thead>

        <tbody>
          {/* Maps over the data received in the applications prop */}
          {applications.map((app) => (
            <tr key={app.id}>
              {/* Post Title */}
              <td>{app.name}</td>

              {/* Status/Progress Column with Color */}
              <td className={`status-cell ${getStatusColor(app.status)}`}>
                {app.status.toUpperCase()}
              </td>

              {/* Info/Action Column (using the infoAction field) */}
              <td>
                {app.infoAction.toLowerCase() === "find opportunities" ? (
                  // redirect user to opportunities page
                  <Link to="/opportunities">{app.infoAction}</Link>
                ) : app.infoAction.toLowerCase() === "message sponsor" ? (
                  // redirects user to messages page
                  <Link to="/messages">{app.infoAction}</Link>
                ) : (
                  // Case 3: Default for other actions (like 'reapply' or 'review deadline')
                  <a href="#">{app.infoAction}</a>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProgressTable;
