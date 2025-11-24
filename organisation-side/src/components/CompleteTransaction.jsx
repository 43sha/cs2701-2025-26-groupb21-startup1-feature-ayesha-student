import React, { useState, useEffect } from "react";
import "../pages/FundTracker.css"; // reuse modal classes from the page CSS (or import specific css)

export default function CompleteTransaction({ transaction, mode = "view", onClose, onSave }) {
  const isViewOnly = mode === "view";
  const [form, setForm] = useState({
    id: transaction.id || "",
    title: transaction.title || "",
    amount: transaction.amount || "",
    date: transaction.date || "",
    status: transaction.status || "Pending",
    notes: transaction.notes || "",
    fileLink: transaction.fileLink || "",
  });

  useEffect(() => {
    setForm({
      id: transaction.id || "",
      title: transaction.title || "",
      amount: transaction.amount || "",
      date: transaction.date || "",
      status: transaction.status || "Pending",
      notes: transaction.notes || "",
      fileLink: transaction.fileLink || "",
    });
  }, [transaction]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (isViewOnly) {
      onClose();
      return;
    }
    // basic validation
    if (!form.title.trim()) return alert("Please enter a title.");
    if (!form.date) return alert("Please provide a date.");
    onSave(form);
  }

  // Ensure date input value is a YYYY-MM-DD (if original value is that already it's fine)
  const dateValue = form.date && form.date.includes("-") ? form.date : form.date; // leave as-is for your demo data

  return (
    <div className="create-modal-overlay">
      <div className="create-modal">
        <button className="create-close" onClick={onClose}>✖</button>

        <h2>{isViewOnly ? "View Transaction" : "Edit Transaction"}</h2>

        <div className="scroll-area">
          <form className="create-form" onSubmit={handleSubmit}>
            <label>
              Transaction ID
              <input name="id" value={form.id} onChange={handleChange} disabled />
            </label>

            <label>
              Title
              <input name="title" value={form.title} onChange={handleChange} disabled={isViewOnly} />
            </label>

            <div className="row">
              <label>
                Amount
                <input name="amount" value={form.amount} onChange={handleChange} disabled={isViewOnly} />
              </label>

              <label>
                Date
                <input type="date" name="date" value={dateValue} onChange={handleChange} disabled={isViewOnly} />
              </label>
            </div>

            <label>
              Status
              <select name="status" value={form.status} onChange={handleChange} disabled={isViewOnly}>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </label>

            <label>
              Notes
              <textarea name="notes" rows="3" value={form.notes} onChange={handleChange} disabled={isViewOnly} />
            </label>

            <label>
              File (optional)
              <input
                type="text"
                name="fileLink"
                value={form.fileLink}
                onChange={handleChange}
                placeholder="Paste file URL or path (front-end demo)"
                disabled={isViewOnly}
              />
            </label>

            <div className="create-actions">
              <button type="button" className="btn-cancel" onClick={onClose}>
                {isViewOnly ? "Close" : "Cancel"}
              </button>

              {!isViewOnly && (
                <button type="submit" className="btn-create">
                  Save Changes
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
