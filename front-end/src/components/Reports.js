import React, { useState } from 'react';

function Reports() {
  // Sample reports data
  const initialReports = [
    {
      id: 'RPT-001',
      reportedUser: 'John Doe',
      userId: 'USER-1234',
      reportedBy: 'Alice Smith',
      reportDate: '2025-11-16',
      issue: 'Inappropriate project description',
      severity: 'Medium',
      status: 'Pending',
      description: 'User posted a project with offensive language and discriminatory content.',
      evidence: ['Screenshot-1.png', 'Screenshot-2.png', 'Project-Link'],
      actions: [],
    },
    {
      id: 'RPT-002',
      reportedUser: 'Bob Johnson',
      userId: 'USER-5678',
      reportedBy: 'Charlie Brown',
      reportDate: '2025-11-15',
      issue: 'Fraud - Fake funding claims',
      severity: 'High',
      status: 'In Review',
      description: 'User claims to have received funding that doesn\'t exist. Evidence shows inconsistent information.',
      evidence: ['Email-Screenshot.pdf', 'Bank-Statement-Fake.jpg'],
      actions: [],
    },
    {
      id: 'RPT-003',
      reportedUser: 'Diana Prince',
      userId: 'USER-9012',
      reportedBy: 'Eve Wilson',
      reportDate: '2025-11-14',
      issue: 'Harassment and bullying',
      severity: 'High',
      status: 'Resolved',
      description: 'User sent harassing messages to other students, creating hostile environment.',
      evidence: ['Chat-Log-1.txt', 'Chat-Log-2.txt', 'Complaint-Letter.pdf'],
      actions: ['Banned', 'Email Sent'],
    },
    {
      id: 'RPT-004',
      reportedUser: 'Frank Miller',
      userId: 'USER-3456',
      reportedBy: 'Grace Lee',
      reportDate: '2025-11-13',
      issue: 'Multiple duplicate accounts',
      severity: 'Low',
      status: 'Pending',
      description: 'User appears to have created multiple accounts to manipulate voting.',
      evidence: ['Account-List.jpg', 'IP-Analysis.pdf'],
      actions: [],
    },
    {
      id: 'RPT-005',
      reportedUser: 'Henry Clark',
      userId: 'USER-7890',
      reportedBy: 'Iris Johnson',
      reportDate: '2025-11-12',
      issue: 'Plagiarized project description',
      severity: 'Medium',
      status: 'Approved',
      description: 'Project description copied directly from another student\'s submission without attribution.',
      evidence: ['Original-Project.pdf', 'Plagiarized-Project.pdf', 'Similarity-Report.pdf'],
      actions: ['Warning Issued'],
    },
  ];

  const [reports, setReports] = useState(initialReports);
  const [selectedReport, setSelectedReport] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterSeverity, setFilterSeverity] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState(null);
  const [confirmMessage, setConfirmMessage] = useState('');

  const severityColors = {
    Low: '#3498db',
    Medium: '#f39c12',
    High: '#e74c3c',
  };

  const statusColors = {
    Pending: '#95a5a6',
    'In Review': '#f39c12',
    Resolved: '#2ecc71',
    Approved: '#2ecc71',
  };

  const filteredReports = reports.filter((r) => {
    const statusMatch = filterStatus === 'All' || r.status === filterStatus;
    const severityMatch = filterSeverity === 'All' || r.severity === filterSeverity;
    return statusMatch && severityMatch;
  });

  const handleActionClick = (action, report) => {
    setModalAction(action);
    setSelectedReport(report);
    switch (action) {
      case 'ban':
        setConfirmMessage(`Ban user "${report.reportedUser}"? This action cannot be undone.`);
        break;
      case 'delete':
        setConfirmMessage(`Permanently delete account for "${report.reportedUser}"? All data will be lost.`);
        break;
      case 'approve':
        setConfirmMessage(`Approve this report and take action?`);
        break;
      case 'reject':
        setConfirmMessage(`Reject this report? No action will be taken.`);
        break;
      case 'warning':
        setConfirmMessage(`Send a warning to "${report.reportedUser}"?`);
        break;
      default:
        break;
    }
    setShowModal(true);
  };

  const confirmAction = () => {
    if (modalAction === 'ban') {
      const updatedReports = reports.map((r) =>
        r.id === selectedReport.id
          ? { ...r, actions: [...r.actions, 'Banned'], status: 'Resolved' }
          : r
      );
      setReports(updatedReports);
      alert(`✓ User ${selectedReport.reportedUser} has been banned.`);
    } else if (modalAction === 'delete') {
      const updatedReports = reports.map((r) =>
        r.id === selectedReport.id
          ? { ...r, actions: [...r.actions, 'Account Deleted'], status: 'Resolved' }
          : r
      );
      setReports(updatedReports);
      alert(`✓ Account for ${selectedReport.reportedUser} has been deleted.`);
    } else if (modalAction === 'approve') {
      const updatedReports = reports.map((r) =>
        r.id === selectedReport.id
          ? { ...r, status: 'Approved', actions: [...r.actions, 'Approved'] }
          : r
      );
      setReports(updatedReports);
      alert(`✓ Report ${selectedReport.id} has been approved.`);
    } else if (modalAction === 'reject') {
      const updatedReports = reports.map((r) =>
        r.id === selectedReport.id
          ? { ...r, status: 'Resolved', actions: [...r.actions, 'Rejected'] }
          : r
      );
      setReports(updatedReports);
      alert(`✓ Report ${selectedReport.id} has been rejected.`);
    } else if (modalAction === 'warning') {
      const updatedReports = reports.map((r) =>
        r.id === selectedReport.id
          ? { ...r, actions: [...r.actions, 'Warning Issued'], status: 'Resolved' }
          : r
      );
      setReports(updatedReports);
      alert(`✓ Warning sent to ${selectedReport.reportedUser}.`);
    }
    setShowModal(false);
    setModalAction(null);
  };

  return (
    <>
      <div className="header">
        <h2>Reports & Moderation</h2>
      </div>

      {/* ============ FILTERS ============ */}
      <div className="card filters-card">
        <h3>Filter Reports</h3>
        <div className="filters-grid">
          <div className="filter-group">
            <label>Status:</label>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option>All</option>
              <option>Pending</option>
              <option>In Review</option>
              <option>Approved</option>
              <option>Resolved</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Severity:</label>
            <select value={filterSeverity} onChange={(e) => setFilterSeverity(e.target.value)}>
              <option>All</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
        </div>
      </div>

      {/* ============ REPORTS LIST ============ */}
      <div className="card">
        <h3>Reports ({filteredReports.length})</h3>
        <div className="reports-list">
          {filteredReports.length === 0 ? (
            <p className="no-reports">No reports match the selected filters.</p>
          ) : (
            filteredReports.map((report) => (
              <div key={report.id} className="report-row">
                <div className="report-row-left">
                  <div className="report-id">{report.id}</div>
                  <div className="report-info">
                    <p className="report-issue">{report.issue}</p>
                    <p className="report-user">User: {report.reportedUser}</p>
                    <p className="report-date">{report.reportDate}</p>
                  </div>
                </div>
                <div className="report-row-right">
                  <span className="severity-badge" style={{ backgroundColor: severityColors[report.severity] }}>
                    {report.severity}
                  </span>
                  <span className="status-badge" style={{ backgroundColor: statusColors[report.status] }}>
                    {report.status}
                  </span>
                  <button className="btn-view" onClick={() => setSelectedReport(report)}>
                    View Details
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ============ REPORT DETAILS PANEL ============ */}
      {selectedReport && (
        <div className="card report-details-card">
          <div className="details-header">
            <h3>Report Details: {selectedReport.id}</h3>
            <button className="btn-close" onClick={() => setSelectedReport(null)}>
              ✕
            </button>
          </div>

          {/* Basic Info */}
          <div className="details-section">
            <h4>Basic Information</h4>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Report ID:</span>
                <span className="detail-value">{selectedReport.id}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Reported User:</span>
                <span className="detail-value">{selectedReport.reportedUser}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">User ID:</span>
                <span className="detail-value">{selectedReport.userId}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Reported By:</span>
                <span className="detail-value">{selectedReport.reportedBy}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Report Date:</span>
                <span className="detail-value">{selectedReport.reportDate}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Issue:</span>
                <span className="detail-value">{selectedReport.issue}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="details-section">
            <h4>Issue Description</h4>
            <p className="description-text">{selectedReport.description}</p>
          </div>

          {/* Severity & Status */}
          <div className="details-section">
            <h4>Status Information</h4>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Severity:</span>
                <span
                  className="severity-badge"
                  style={{ backgroundColor: severityColors[selectedReport.severity] }}
                >
                  {selectedReport.severity}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Current Status:</span>
                <span
                  className="status-badge"
                  style={{ backgroundColor: statusColors[selectedReport.status] }}
                >
                  {selectedReport.status}
                </span>
              </div>
            </div>
          </div>

          {/* Evidence */}
          <div className="details-section">
            <h4>Evidence & Attachments</h4>
            <div className="evidence-list">
              {selectedReport.evidence.length === 0 ? (
                <p>No evidence attached.</p>
              ) : (
                selectedReport.evidence.map((file, idx) => (
                  <div key={idx} className="evidence-item">
                    <span className="evidence-icon">📎</span>
                    <span className="evidence-name">{file}</span>
                    <button className="btn-view-evidence">View</button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Actions Taken */}
          <div className="details-section">
            <h4>Actions Taken</h4>
            <div className="actions-history">
              {selectedReport.actions.length === 0 ? (
                <p>No actions taken yet.</p>
              ) : (
                selectedReport.actions.map((action, idx) => (
                  <div key={idx} className="action-item">
                    <span className="action-check">✓</span>
                    <span className="action-text">{action}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="details-section action-buttons-section">
            <h4>Moderation Actions</h4>
            <div className="button-grid">
              {selectedReport.status !== 'Resolved' && (
                <>
                  <button
                    className="btn btn-warning"
                    onClick={() => handleActionClick('warning', selectedReport)}
                  >
                    ⚠️ Issue Warning
                  </button>
                  <button
                    className="btn btn-approve"
                    onClick={() => handleActionClick('approve', selectedReport)}
                  >
                    ✓ Approve Report
                  </button>
                  <button
                    className="btn btn-reject"
                    onClick={() => handleActionClick('reject', selectedReport)}
                  >
                    ✗ Reject Report
                  </button>
                </>
              )}
              <button className="btn btn-ban" onClick={() => handleActionClick('ban', selectedReport)}>
                🚫 Ban User
              </button>
              <button
                className="btn btn-delete"
                onClick={() => handleActionClick('delete', selectedReport)}
              >
                🗑️ Delete Account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============ CONFIRMATION MODAL ============ */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Confirm Action</h3>
            <p>{confirmMessage}</p>
            <div className="modal-buttons">
              <button className="btn btn-danger" onClick={confirmAction}>
                Confirm
              </button>
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Reports;
