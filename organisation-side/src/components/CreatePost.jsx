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
    applications: "", // for My Projects / Tester
    fund: "",        // for Funding (optional)
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) return alert("Please enter a title.");
    if (!form.deadline) return alert("Please pick a deadline.");
    if (type === "my" && !form.category) return alert("Please choose a category.");

    // Prepare the new post object depending on type
    let newPost = {};
    if (type === "tester") {
      newPost = {
        title: form.title,
        applications: form.applications || 0,
        payment: form.payment || "$0",
        status: form.status,
        deadline: form.deadline,
      };
    } else if (type === "my") {
      newPost = {
        title: form.title,
        applications: form.applications || 0,
        category: form.category,
        status: form.status,
        deadline: form.deadline,
      };
    }

    // Call the onCreate callback from Opportunities.jsx
    onCreate(newPost);

    // Reset form
    setForm({
      title: "",
      description: "",
      payment: "",
      category: "",
      deadline: "",
      status: "open",
      applications: "",
      fund: "",
    });
  };

  return (
    <div className="create-modal-overlay">
      <div className="create-modal">
        <button className="create-close" onClick={onClose}>✖</button>

        <h2>{type === "tester" ? "Create Tester Opportunity" : "Create My Project"}</h2>

        <div className="scroll-area">
          <form className="create-form" onSubmit={handleSubmit}>
            <label>
              Title
              <input name="title" value={form.title} onChange={handleChange} />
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

            <label>
              Applications (optional)
              <input
                name="applications"
                type="number"
                min="0"
                value={form.applications}
                onChange={handleChange}
              />
            </label>

            {type === "tester" && (
              <label>
                Payment (per hour)
                <input name="payment" value={form.payment} onChange={handleChange} />
              </label>
            )}

            <div className="row">
              <label>
                Deadline
                <input type="date" name="deadline" value={form.deadline} onChange={handleChange} />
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
              <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn-create">Create</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
