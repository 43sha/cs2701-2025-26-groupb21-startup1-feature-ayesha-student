import React, { useState } from "react";
import "./CreatePost.css";

export default function CreatePost({ onClose, type, onCreate }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    payment: "",
    category: "",
    deadline: "",
    status: "open",
    applications: 0,
    fund: "",
  });

  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const newFiles = files.map((file, idx) => ({
      id: Date.now() + idx,
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + " MB",
      type: file.type,
      uploadDate: new Date().toISOString().split("T")[0],
    }));
    setUploadedFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (fileId) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) return alert("Please enter a title.");
    if (!form.deadline) return alert("Please pick a deadline.");
    if (type === "my" && !form.category) return alert("Please choose a category.");

    let newPost = {};
    if (type === "tester") {
      newPost = {
        title: form.title,
        description: form.description,
        applications: 0,
        payment: form.payment || "£0",
        status: form.status,
        deadline: form.deadline,
        applicants: [], // Initialize empty applicants array
      };
    } else if (type === "my") {
      newPost = {
        title: form.title,
        description: form.description,
        applications: 0,
        category: form.category,
        status: form.status,
        deadline: form.deadline,
        applicants: [], // Initialize empty applicants array
      };
    }

    onCreate(newPost);

    // Reset form
    setForm({
      title: "",
      description: "",
      payment: "",
      category: "",
      deadline: "",
      status: "open",
      applications: 0,
      fund: "",
    });
    setUploadedFiles([]);
  };

  return (
    <div className="create-modal-overlay">
      <div className="create-modal">
        <button className="create-close" onClick={onClose}>
          ✖
        </button>

        <h2>{type === "tester" ? "Create Tester Opportunity" : "Create My Project"}</h2>

        <div className="scroll-area">
          <form className="create-form" onSubmit={handleSubmit}>
            <label>
              Title
              <input name="title" value={form.title} onChange={handleChange} required />
            </label>

            <label>
              Description
              <textarea name="description" value={form.description} onChange={handleChange} rows="3" />
            </label>

            {type === "my" && (
              <label>
                Category
                <select name="category" value={form.category} onChange={handleChange}>
                  <option value="">Select category</option>
                  <option>Technology</option>
                  <option>Education</option>
                  <option>Design</option>
                  <option>Agriculture</option>
                  <option>Business</option>
                  <option>Communication</option>
                  <option>Health</option>
                  <option>Environment</option>
                </select>
              </label>
            )}

            {type === "tester" && (
              <label>
                Payment (per hour)
                <input name="payment" value={form.payment} onChange={handleChange} placeholder="£20" />
              </label>
            )}

            {/* File Upload Section */}
            <div className="file-upload-section">
              <label>
                Upload Requirements/Documents (Optional)
                <input type="file" multiple accept=".pdf,.doc,.docx,.png,.jpg,.jpeg" onChange={handleFileUpload} />
              </label>
              <p className="file-hint">Max 250MB total. Accepted: PDF, DOC, DOCX, PNG, JPG</p>

              {uploadedFiles.length > 0 && (
                <div className="uploaded-files-preview">
                  <h4>Uploaded Files ({uploadedFiles.length})</h4>
                  {uploadedFiles.map((file) => (
                    <div key={file.id} className="file-preview-item">
                      <span>
                        {file.name} ({file.size})
                      </span>
                      <button type="button" onClick={() => removeFile(file.id)}>
                        ✖
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="row">
              <label>
                Deadline
                <input type="date" name="deadline" value={form.deadline} onChange={handleChange} required />
              </label>

              <label>
                Status
                <select name="status" value={form.status} onChange={handleChange}>
                  <option value="open">Open</option>
                  <option value="closed">Closed</option>
                </select>
              </label>
            </div>

            <div className="create-actions">
              <button type="button" className="btn-cancel" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn-create">
                Create
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
