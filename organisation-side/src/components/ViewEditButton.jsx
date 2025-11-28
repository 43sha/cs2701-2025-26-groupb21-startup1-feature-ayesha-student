import React, { useState } from "react";
import "./CreatePost.css";

export default function ViewEditButton({ post, type, onClose, onSave, onDelete, isViewOnly }) {
  const [form, setForm] = useState({
    title: post.title || "",
    description: post.description || "",
    category: post.category || "",
    payment: post.payment || "",
    applications: post.applications || 0,
    status: post.status || "open",
    deadline: post.deadline || "",
    projectBy: post.projectBy || "",
    fund: post.fund || "",
    studentEmail: post.studentEmail || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isViewOnly) return;

    if (!form.title.trim()) return alert("Please enter a title.");
    if (!form.deadline) return alert("Please pick a deadline.");
    if (type === "my" && !form.category) return alert("Please choose a category.");

    onSave(form);
  };

  const downloadFile = (file) => {
    alert(`Downloading: ${file.name} (${file.size})`);
  };

  const getTitle = () => {
    const action = isViewOnly ? "View" : "Edit";
    if (type === "funding") return `${action} Funding Opportunity`;
    if (type === "tester") return `${action} Tester Opportunity`;
    if (type === "my") return `${action} My Project`;
    return `${action} Post`;
  };

  return (
    <div className="create-modal-overlay">
      <div className="create-modal">
        <button className="create-close" onClick={onClose}>
          ✖
        </button>

        <h2>{getTitle()}</h2>

        <div className="scroll-area">
          <form className="create-form" onSubmit={handleSubmit}>
            <label>
              Title
              <input name="title" value={form.title} onChange={handleChange} disabled={isViewOnly} />
            </label>

            <label>
              Description
              <textarea name="description" value={form.description} onChange={handleChange} rows="3" disabled={isViewOnly} />
            </label>

            {/* Funding Tab Specific Fields */}
            {type === "funding" && (
              <>
                <label>
                  Project By
                  <input name="projectBy" value={form.projectBy} onChange={handleChange} disabled={isViewOnly} />
                </label>

                <label>
                  Student Email
                  <input name="studentEmail" value={form.studentEmail} onChange={handleChange} disabled />
                </label>

                <label>
                  Fund Required
                  <input name="fund" value={form.fund} onChange={handleChange} disabled={isViewOnly} />
                </label>

                {/* Display Project Files in View Mode */}
                {isViewOnly && post.projectFiles && post.projectFiles.length > 0 && (
                  <div className="files-section">
                    <h3>Project Files ({post.projectFiles.length})</h3>
                    <div className="files-grid">
                      {post.projectFiles.map((file) => (
                        <div key={file.id} className="file-item">
                          <div className="file-icon">📄</div>
                          <div className="file-info">
                            <p className="file-name">{file.name}</p>
                            <p className="file-meta">
                              {file.size} • {file.uploadDate}
                            </p>
                          </div>
                          <button type="button" className="download-btn" onClick={() => downloadFile(file)}>
                            ⬇
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Category for Funding and My Projects */}
            {(type === "my" || type === "funding") && (
              <label>
                Category
                <select name="category" value={form.category} onChange={handleChange} disabled={isViewOnly}>
                  <option value="">Select category</option>
                  <option>Technology</option>
                  <option>Education</option>
                  <option>Design</option>
                  <option>AI</option>
                  <option>Agriculture</option>
                  <option>Business</option>
                  <option>Communication</option>
                  <option>Health</option>
                  <option>Environment</option>
                </select>
              </label>
            )}

            {/* Tester Tab Specific Fields */}
            {type === "tester" && (
              <>
                <label>
                  Applications Received
                  <input type="number" name="applications" value={form.applications} onChange={handleChange} disabled={isViewOnly} />
                </label>

                <label>
                  Payment (per hour)
                  <input name="payment" value={form.payment} onChange={handleChange} disabled={isViewOnly} />
                </label>
              </>
            )}

            <div className="row">
              <label>
                Deadline
                <input type="date" name="deadline" value={form.deadline} onChange={handleChange} disabled={isViewOnly} />
              </label>

              {/* Status for Tester and My Projects */}
              {(type === "tester" || type === "my") && (
                <label>
                  Status
                  <select name="status" value={form.status} onChange={handleChange} disabled={isViewOnly}>
                    <option value="open">Open</option>
                    <option value="closed">Closed</option>
                  </select>
                </label>
              )}
            </div>

            {/* Actions Footer */}
            <div className="create-actions">
              {!isViewOnly ? (
                <button type="button" className="btn-delete" onClick={onDelete}>
                  Delete
                </button>
              ) : (
                <div />
              )}

              <div className="create-actions-right">
                <button type="button" className="btn-cancel" onClick={onClose}>
                  {isViewOnly ? "Close" : "Cancel"}
                </button>
                {!isViewOnly && (
                  <button type="submit" className="btn-create">
                    Save Changes
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
