import React from "react";
import "./CreatePost.css";

export default function ApplicationsModal({ post, onClose, type }) {
  const applications = post.applicants || [];

  const downloadFile = (file) => {
    alert(`Downloading: ${file.name} (${file.size})`);
  };

  return (
    <div className="create-modal-overlay">
      <div className="create-modal applications-modal">
        <button className="create-close" onClick={onClose}>
          ✖
        </button>

        <h2>Applications for "{post.title}"</h2>
        <p className="modal-subtitle">{applications.length} application(s) received</p>

        <div className="scroll-area">
          {applications.length === 0 ? (
            <p className="no-applications">No applications yet.</p>
          ) : (
            <div className="applications-list">
              {applications.map((app, idx) => (
                <div key={idx} className="application-card">
                  <div className="app-header">
                    <div>
                      <h3>{app.studentName}</h3>
                      <p className="student-email">{app.studentEmail}</p>
                      <p className="applied-date">Applied: {app.appliedDate}</p>
                    </div>
                    <span className={`status-badge ${app.status}`}>{app.status}</span>
                  </div>

                  <div className="app-files">
                    <h4>Uploaded Files ({app.uploadedFiles.length})</h4>
                    <div className="files-grid">
                      {app.uploadedFiles.map((file) => (
                        <div key={file.id} className="file-item">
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
