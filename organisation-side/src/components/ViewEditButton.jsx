import React, { useState } from "react";
import "./CreatePost.css"; // Assuming it shares styles with CreatePost

// --- NEW: Added isViewOnly and onDelete to props ---
export default function ViewEditButton({ post, type, onClose, onSave, onDelete, isViewOnly }) {
  const [form, setForm] = useState({
    title: post.title || "",
    description: post.description || "",
    category: post.category || "",
    payment: post.payment || "",
    applications: post.applications || 0,
    status: post.status || "open",
    deadline: post.deadline || "",
    // --- Added fields for funding tab ---
    projectBy: post.projectBy || "",
    fund: post.fund || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isViewOnly) return; // Don't submit in view-only mode
    
    // Your validation is good
    if (!form.title.trim()) return alert("Please enter a title.");
    if (!form.deadline) return alert("Please pick a deadline.");
    if (type === "my" && !form.category) return alert("Please choose a category.");
    
    onSave(form); // Call the onSave function from props
  };

  // --- REMOVED: The check that blocked the "funding" tab ---
  // if (type !== "tester" && type !== "my") return null;

  // Helper to get the right title
  const getTitle = () => {
    const action = isViewOnly ? "View" : "Edit";
    if (type === 'funding') return `${action} Funding Opportunity`;
    if (type === 'tester') return `${action} Tester Opportunity`;
    if (type === 'my') return `${action} My Project`;
    return `${action} Post`;
  }

  return (
    <div className="create-modal-overlay">
      <div className="create-modal">
        <button className="create-close" onClick={onClose}>✖</button>

        {/* --- NEW: Dynamic Title --- */}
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

            {/* --- NEW: Show fields for "Funding" tab --- */}
            {type === "funding" && (
              <>
                <label>
                  Project By
                  <input name="projectBy" value={form.projectBy} onChange={handleChange} disabled={isViewOnly} />
                </label>
                <label>
                  Fund Required
                  <input name="fund" value={form.fund} onChange={handleChange} disabled={isViewOnly} />
                </label>
              </>
            )}

            {/* Show Category for "Funding" and "My" */}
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

              {/* Show Status for "Tester" and "My" */}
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

            {/* --- NEW: Dynamic actions footer --- */}
            <div className="create-actions">
              {/* Show Delete button only in "Edit" mode */}
              {!isViewOnly ? (
                <button type="button" className="btn-delete" onClick={onDelete}>
                  Delete
                </button>
              ) : (
                <div /> // Empty div to keep alignment
              )}
              
              <div className="create-actions-right">
                <button type="button" className="btn-cancel" onClick={onClose}>
                  {isViewOnly ? "Close" : "Cancel"}
                </button>
                {/* Show Save button only in "Edit" mode */}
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