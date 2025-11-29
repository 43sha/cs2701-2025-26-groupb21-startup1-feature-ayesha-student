import React from "react";
import "./CreatePost.css"; // Using this CSS file as per your setup

export default function ApplicationsModal({ post, onClose, onUpdateApplicationStatus }) {
  const applications = post.applicants || [];

  const downloadFile = (file) => {
    alert(`Downloading: ${file.name} (${file.size})`);
  };

  // This function now calls the prop passed from Opportunities.jsx
  const handleStatusChange = (studentId, newStatus) => {
    if (onUpdateApplicationStatus) {
      // 🟢 Use post.id and app.studentId (or email if you prefer, just be consistent)
      onUpdateApplicationStatus(post.id, studentId, newStatus);
    }
  };

  return (
    <div className="create-modal-overlay">
      <div className="create-modal applications-modal">
        <button className="create-close" onClick={onClose}>
          ✖
        </button>

        <h2>Applications for "{post.title}"</h2>
        <p className="modal-subtitle">{applications.length} application(s) received</p>

        {/* Student file prompt */}
        <div className="files-section" style={{ marginBottom: '20px', background: '#e8f4ff' }}>
            <h3 style={{ margin: 0, color: '#007bff' }}>Student Application Requirements</h3>
            <p className="file-meta" style={{ marginTop: '5px' }}>
                Students were prompted to upload a **CV/Resume**, **Academic Achievements**, and any **role/project-specific documents**.
            </p>
        </div>
        
        <div className="scroll-area">
          {applications.length === 0 ? (
            <p className="no-applications">No applications yet.</p>
          ) : (
            <div className="applications-list">
              {applications.map((app) => ( // removed idx
                // 🟢 ADDED DYNAMIC CLASS FOR COLOR
                <div key={app.studentId} className={`application-card ${app.status}`}> 
                  <div className="app-header">
                    <div>
                      <h3>{app.studentName}</h3>
                      <p className="student-email">{app.studentEmail}</p>
                      <p className="applied-date">Applied: {app.appliedDate}</p>
                    </div>
                    
                    <div className="status-selector">
                        <select 
                            value={app.status}
                            // 🟢 Use app.studentId
                            onChange={(e) => handleStatusChange(app.studentId, e.target.value)}
                            className="status-dropdown" 
                            style={{ width: '120px', padding: '8px 10px' }} 
                        >
                            {/* 🟢 REMOVED "reviewed" */}
                            <option value="pending">Pending</option>
                            <option value="accepted">Accepted</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </div>
                  </div>

                  <div className="app-files">
                    <h4>Uploaded Files ({app.uploadedFiles.length})</h4>
                    <div className="files-grid">
                      {app.uploadedFiles.map((file) => (
                        <div key={file.id} className="file-item">
                          {/* ... (file display logic) ... */}
                          <div className="file-icon">📄</div>
                          <div className="file-info">
                            <p className="file-name">{file.name}</p>
                            <p className="file-meta">
                              {file.size} • {file.uploadDate}
                            </p>
                          </div>
                          <button className="download-btn" onClick={() => downloadFile(file)}>
                            ⬇
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="create-actions" style={{ marginTop: "20px" }}>
            <button type="button" className="btn-cancel" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
