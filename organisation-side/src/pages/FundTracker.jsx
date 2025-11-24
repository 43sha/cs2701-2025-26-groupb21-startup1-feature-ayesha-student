import React, { useState, useMemo } from "react";
import "./FundTracker.css";
import CompleteTransaction from "../components/CompleteTransaction";
import Verification from "../components/Verification";
import Feedback from "../components/Feedback"; 
import SuccessRateAnalytics from "../components/SuccessRateAnalytics"; 

// 🟢 Chart.js imports and Registration
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

// Local image you uploaded (optional)
const HERO_IMG = "/mnt/data/Organisation Side - Fund Tracker Page.png";

export default function FundTracker() {
    // sample initial data
    // 🟢 INITIAL DATA: Added new fields (rating and isSuccessful) to existing completed transactions 
    // to populate the analytics chart initially.
    const initialTransactions = [
        { id: "FF01", title: "Smart Farming", amount: "£23,000", date: "2025-10-19", status: "Pending", notes: "" },
        { id: "FF02", title: "AI in Healthcare Initiative", amount: "£34,086", date: "2025-11-21", status: "Completed", notes: "", rating: 4, isSuccessful: true },
        { id: "FF03", title: "Clean Energy Kit", amount: "£18,450", date: "2026-02-18", status: "Completed", notes: "", rating: 5, isSuccessful: true },
        { id: "FF04", title: "EdTech Pilot", amount: "£12,000", date: "2025-12-05", status: "Pending", notes: "" },
        { id: "FF05", title: "Water Purification Project", amount: "£27,500", date: "2026-01-10", status: "Completed", notes: "", rating: 2, isSuccessful: false },
        { id: "FF06", title: "Urban Gardening", amount: "£15,750", date: "2025-09-30", status: "Pending", notes: "" },
        { id: "FF07", title: "Renewable Energy Research", amount: "£45,300", date: "2026-03-12", status: "Completed", notes: "", rating: 5, isSuccessful: true },
        { id: "FF08", title: "Healthcare Access Program", amount: "£29,900", date: "2025-11-15", status: "Pending", notes: "" },
        { id: "FF09", title: "AI for Social Good", amount: "£38,200", date: "2026-02-25", status: "Completed", notes: "", rating: 3, isSuccessful: false },
        { id: "FF10", title: "Sustainable Agriculture", amount: "£22,400", date: "2025-10-10", status: "Pending", notes: "" },
    ];

    const [transactions, setTransactions] = useState(initialTransactions);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [selectedTx, setSelectedTx] = useState(null);
    const [txMode, setTxMode] = useState("view"); // 'view' or 'edit'
    const [showTxModal, setShowTxModal] = useState(false);

    // Verification modal state for Complete Payment
    const [showVerification, setShowVerification] = useState(false);
    const [pendingTxId, setPendingTxId] = useState(null);

    // 🟢 CORRECTED: Feedback Modal State (Moved inside component)
    const [showFeedbackModal, setShowFeedbackModal] = useState(false);
    const [feedbackTxId, setFeedbackTxId] = useState(null); // ID for feedback

    // 🟢 CORRECTED: Analytics State (Moved inside component)
    const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);

    // derived stats
    const stats = useMemo(() => {
        const totalFunds = transactions.reduce((acc, t) => {
            const num = Number(String(t.amount || "").replace(/[^0-9.-]+/g, "")) || 0;
            return acc + num;
        }, 0);
        const pending = transactions.filter(t => t.status.toLowerCase() === "pending").length;
        const completed = transactions.filter(t => t.status.toLowerCase() === "completed").length;
        return {
            totalFunds: `£${totalFunds.toLocaleString()}`,
            totalCount: transactions.length,
            pending,
            completed
        };
    }, [transactions]);

    // Open view/edit modal
    function openModal(tx, mode = "view") {
        setSelectedTx(tx);
        setTxMode(mode);
        setShowTxModal(true);
    }

    function closeTxModal() {
        setSelectedTx(null);
        setShowTxModal(false);
    }

    // Save edited transaction (updates state)
    function handleSave(updatedTx) {
        setTransactions(prev => prev.map(t => (t.id === updatedTx.id ? { ...t, ...updatedTx } : t)));
        closeTxModal();
    }

    // Start complete payment (open verification)
    function handleCompletePaymentStart(txId) {
        setPendingTxId(txId);
        setShowVerification(true);
    }

    // 🟢 UPDATED LOGIC: Called when verification code entered successfully
    function handleCompletePaymentVerified(codeEntered) {
        if (!codeEntered || codeEntered.trim() === "") {
            alert("Please enter the verification code.");
            return;
        }

        // 1. Update the transaction status to "Completed"
        setTransactions(prev => prev.map(t => (t.id === pendingTxId ? { ...t, status: "Completed" } : t)));
        
        // 2. Close the verification modal
        setShowVerification(false);
        
        // 3. Open the Feedback modal for the just-completed transaction
        setFeedbackTxId(pendingTxId);
        setShowFeedbackModal(true); 
        
        setPendingTxId(null); // Clear the pending ID
    }

    // 🟢 NEW FUNCTION: Handles feedback submission
    function handleFeedbackSubmit(txId, rating, wasSuccessful) {
        setTransactions(prev => prev.map(t => 
            (t.id === txId 
                ? { 
                    ...t, 
                    rating: rating,
                    isSuccessful: wasSuccessful, 
                  } 
                : t)
        ));
        setShowFeedbackModal(false);
        setFeedbackTxId(null);
    }

    // Filtering for search/category
    const filtered = transactions.filter(t => {
        const matchesSearch = search.trim() === "" || t.title.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase());
        const matchesCategory =
            category === "" || t.status.toLowerCase() === category.toLowerCase();
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="fundtracker-container">
            <div className="page-header">
                <h1>Fund Tracker</h1>
                {/* 🟢 HEADER STRUCTURE FOR BUTTON ALIGNMENT */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <p>Monitor and Manage your funding transactions securely</p>
                    <button 
                        className="action-btn view-btn" 
                        style={{ marginLeft: '10px', padding: '8px 16px', background: '#4da6ff' }}
                        onClick={() => setShowAnalyticsModal(true)}
                    >
                        View Analytics
                    </button>
                </div>
            </div>

            {/* optional hero image (comment out if you don't want it) */}
            {/* <img src={HERO_IMG} alt="Fund tracker hero" style={{ width: 360, marginBottom: 14 }} /> */}

            <div className="stats-row">
                <div className="stat-card blue">
                    <h3>{stats.totalFunds}</h3>
                    <p>Total Funds Allocated</p>
                </div>
                <div className="stat-card green">
                    <h3>{stats.totalCount}</h3>
                    <p>Transactions Available</p>
                </div>
                <div className="stat-card purple">
                    <h3>{stats.pending}</h3>
                    <p>Pending Transactions</p>
                </div>
                <div className="stat-card orange">
                    <h3>{stats.completed}</h3>
                    <p>Completed Transactions</p>
                </div>
            </div>

            <div className="filter-row">
                <div className="filter-left">
                    <select className="category-dropdown" value={category} onChange={e => setCategory(e.target.value)}>
                        <option value="">Status</option>
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                    </select>

                    <input
                        className="search-input"
                        placeholder="Project Name or ID..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="table-wrap">
                <table className="fund-table">
                    <thead>
                        <tr>
                            <th>Project Title</th>
                            <th>Amount</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Transaction ID</th>
                            <th className="actions-col">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filtered.map(tx => (
                            <tr key={tx.id}>
                                <td>{tx.title}</td>
                                <td className="amount-col">{tx.amount}</td>
                                <td className="date-col">{tx.date}</td>
                                <td>
                                    <span className={`status-badge ${tx.status.toLowerCase() === "pending" ? "pending" : "completed"}`}>
                                        {tx.status}
                                    </span>
                                </td>
                                <td>{tx.id}</td>
                                <td>
                                    <div className="action-buttons">
                                        <button className="action-btn view-btn" onClick={() => openModal(tx, "view")}>View</button>
                                        <button className="action-btn edit-btn" onClick={() => openModal(tx, "edit")}>Edit</button>

                                        {/* Complete Payment shows only for Pending */}
                                        {tx.status.toLowerCase() === "pending" && (
                                            <button className="action-btn complete-btn" onClick={() => handleCompletePaymentStart(tx.id)}>
                                                Complete Payment
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {filtered.length === 0 && (
                            <tr>
                                <td colSpan={6} style={{ textAlign: "center", padding: "28px 0", color: "#777" }}>
                                    No transactions found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Transaction view / edit modal */}
            {showTxModal && selectedTx && (
                <CompleteTransaction
                    transaction={selectedTx}
                    mode={txMode} // 'view' or 'edit'
                    onClose={closeTxModal}
                    onSave={handleSave}
                />
            )}

            {/* Verification modal for completing payment */}
            {showVerification && (
                <Verification
                    onCancel={() => { setShowVerification(false); setPendingTxId(null); }}
                    onVerified={(code) => handleCompletePaymentVerified(code)}
                />
            )}
            
            {/* 🟢 NEW: Feedback Modal (Uses your component name: Feedback.jsx) */}
            {showFeedbackModal && feedbackTxId && (
                <Feedback
                    txId={feedbackTxId}
                    onClose={() => setShowFeedbackModal(false)}
                    onSubmit={handleFeedbackSubmit}
                />
            )}

            {/* 🟢 NEW: Analytics Modal (Uses your component name: SuccessRateAnalytics.jsx) */}
            {showAnalyticsModal && (
                <SuccessRateAnalytics
                    transactions={transactions}
                    onClose={() => setShowAnalyticsModal(false)}
                />
            )}
        </div>
    );
}
