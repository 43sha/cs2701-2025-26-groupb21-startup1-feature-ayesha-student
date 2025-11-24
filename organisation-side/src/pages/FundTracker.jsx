import React, { useState, useMemo } from "react";
import "./FundTracker.css";

export default function FundTracker() {
  // Mock data (replace with API/backend later)
  const initialTransactions = [
    { id: "FF01", title: "Smart Farming", amount: "£23,000", date: "2025-10-19", status: "pending" },
    { id: "FF02", title: "AI in Healthcare Initiative", amount: "£34,086", date: "2025-11-21", status: "completed" },
    { id: "FF03", title: "Clean Energy Kit", amount: "£18,450", date: "2026-02-18", status: "completed" },
    { id: "FF04", title: "EdTech Pilot", amount: "£12,900", date: "2026-01-10", status: "pending" },
  ];

  const [transactions, setTransactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(""); // placeholder for future use
  const [selectedStatus, setSelectedStatus] = useState("");

  // Stats (simple derived values)
  const stats = useMemo(() => {
    const totalFunds = transactions.reduce((sum, t) => {
      // remove non-numeric chars to sum
      const num = Number(String(t.amount).replace(/[^0-9.-]+/g, ""));
      return sum + (isNaN(num) ? 0 : num);
    }, 0);
    const totalTx = transactions.length;
    const pending = transactions.filter((t) => t.status === "pending").length;
    const completed = transactions.filter((t) => t.status === "completed").length;
    return {
      totalFunds: `£${totalFunds.toLocaleString()}`,
      totalTx,
      pending,
      completed,
    };
  }, [transactions]);

  // Simple search + status filter
  const visibleTransactions = transactions.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.trim().toLowerCase());
    const matchesStatus = selectedStatus ? t.status === selectedStatus : true;
    const matchesCategory = category ? (t.category === category) : true; // currently none of mock rows have category
    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Action handlers (stubs you can expand)
  const handleView = (tx) => {
    alert(`View Transaction:\n\n${tx.id} — ${tx.title}\nAmount: ${tx.amount}\nDate: ${tx.date}\nStatus: ${tx.status}`);
  };

  const handleEdit = (tx) => {
    // open modal or navigate to edit page — for now a prompt example
    const newTitle = window.prompt("Edit transaction title:", tx.title);
    if (newTitle !== null) {
      setTransactions((prev) => prev.map((p) => (p.id === tx.id ? { ...p, title: newTitle } : p)));
    }
  };

  const handleDelete = (tx) => {
    if (!window.confirm(`Delete transaction ${tx.id} — "${tx.title}" ?`)) return;
    setTransactions((prev) => prev.filter((p) => p.id !== tx.id));
  };

  return (
    <div className="fundtracker-container">
      <div className="fundtracker-header">
        <h1>Fund Tracker</h1>
        <p className="subtitle">Monitor and Manage your funding transactions securely</p>
      </div>

      <div className="stats-row">
        <div className="stat-card card-aqua">
          <div className="stat-number">{stats.totalFunds}</div>
          <div className="stat-label">Total Funds Allocated</div>
        </div>

        <div className="stat-card card-green">
          <div className="stat-number">{stats.totalTx}</div>
          <div className="stat-label">Transactions Available</div>
        </div>

        <div className="stat-card card-purple">
          <div className="stat-number">{stats.pending}</div>
          <div className="stat-label">Pending Transactions</div>
        </div>

        <div className="stat-card card-orange">
          <div className="stat-number">{stats.completed}</div>
          <div className="stat-label">Completed Transactions</div>
        </div>
      </div>

      <div className="filter-bar">
        <select className="category-select" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Category</option>
          <option>Education</option>
          <option>Agriculture</option>
          <option>Technology</option>
        </select>

        <div className="search-box">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Project Name....."
            className="search-input"
          />
          <button className="clear-btn" onClick={() => setSearch("")}>✖</button>
        </div>

        <select className="status-select" value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="table-card">
        <table className="fund-table">
          <thead>
            <tr>
              <th>Project Title</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              <th>Transaction ID</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {visibleTransactions.length === 0 ? (
              <tr>
                <td colSpan="6" className="no-results">No transactions found.</td>
              </tr>
            ) : (
              visibleTransactions.map((tx) => (
                <tr key={tx.id}>
                  <td className="title-cell">{tx.title}</td>
                  <td className="amount-cell">{tx.amount}</td>
                  <td className="date-cell">{new Date(tx.date).toLocaleDateString()}</td>
                  <td className="status-cell">
                    <span className={`status-badge ${tx.status === "completed" ? "completed" : "pending"}`}>
                      {tx.status === "completed" ? "Completed" : "Pending"}
                    </span>
                  </td>
                  <td className="id-cell">{tx.id}</td>
                  <td className="actions-cell">
                    <button className="action action-view" onClick={() => handleEdit(tx)}>Edit</button>
                    <button className="action action-view" onClick={() => handleView(tx)}>View</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
