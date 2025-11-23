import React, { useState } from "react";
import "./CreatePost.css";

export default function CreatePost({ onClose, type }) {

  const [form, setForm] = useState({
    title: "",
    description: "",
    payment: "",
    category: "",
    deadline: "",
    status: "open",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) return alert("Please enter a title.");
    if (!form.deadline) return alert("Please pick a deadline.");
    if (type === "my" && !form.category) return alert("Please choose a category.");

    console.log("NEW POST CREATED:", form);

    onClose();
  };

  return (
    <div className="create-modal-overlay">
      <div className="create-modal">

        <button className="create-close" onClick={onClose}>✖</button>

        <h2>
          {type === "tester" ? "Create Tester Opportunity" : "Create My Project"}
        </h2>

        <div className="scroll-area">
          <form className="create-form" onSubmit={handleSubmit}>

            <label>
              Title
              <input name="title" value={form.title} onChange={handleChange} />
            </label>

            <label>
              Description
              <textarea 
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="3"
              />
            </label>

            {/* Only My Projects need Category */}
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
              Payment (optional)
              <input name="payment" value={form.payment} onChange={handleChange} />
            </label>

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
