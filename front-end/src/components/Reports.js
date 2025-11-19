import React, { useState } from 'react';

function Reports() {
  // Sample reports data
  const initialReports = [
    {
      id: 'RPT-001',
      reportedUser: 'John Doe',
      userId: 'USER-1234',
      reportedBy: 'Alice Smith',
      reporterContact: 'alice.smith@example.com',
      reportDate: '2025-11-16 13:22',
      issue: 'Inappropriate project description',
      severity: 'Medium',
      status: 'Pending',
      description: 'User posted a project with offensive language and discriminatory content. Example excerpt shown below.',
      conversationExcerpt: "\"This project is for people like X and they should not get help\" — posted in project description.",
      ipAddress: '82.45.12.101',
      location: 'London, UK',
      associatedReports: 2,
      lastActive: '2025-11-15',
      evidence: ['Screenshot-1.png', 'Screenshot-2.png', 'Project-Link'],
      evidenceContent: {
        'Screenshot-1.png': '[Image - Screenshot of project description with offensive content]',
        'Screenshot-2.png': '[Image - Screenshot of user profile with inappropriate language]',
        'Project-Link': 'https://example.com/projects/123'
      },
      actions: [],
    },
    {
      id: 'RPT-002',
      reportedUser: 'Bob Johnson',
      userId: 'USER-5678',
      reportedBy: 'Charlie Brown',
      reporterContact: 'charlie.brown@example.com',
      reportDate: '2025-11-15 09:04',
      issue: 'Fraud - Fake funding claims',
      severity: 'High',
      status: 'In Review',
      description: 'User claims to have received funds which do not match platform records. Bank-like documents appear altered.',
      conversationExcerpt: '"I received 10k from sponsor XYZ" — private message that doesn\'t match records.',
      ipAddress: '185.62.47.20',
      location: 'Manchester, UK',
      associatedReports: 4,
      lastActive: '2025-11-10',
      evidence: ['Email-Screenshot.pdf', 'Bank-Statement-Fake.jpg'],
      evidenceContent: {
        'Email-Screenshot.pdf': '[PDF - Email claiming $10,000 received from unknown sponsor]',
        'Bank-Statement-Fake.jpg': '[Image - Doctored bank statement screenshot]'
      },
      actions: [],
    },
    {
      id: 'RPT-003',
      reportedUser: 'Diana Prince',
      userId: 'USER-9012',
      reportedBy: 'Eve Wilson',
      reporterContact: 'eve.wilson@example.com',
      reportDate: '2025-11-14 18:40',
      issue: 'Harassment and bullying',
      severity: 'High',
      status: 'Resolved',
      description: 'User sent harassing messages to other students, creating hostile environment.',
      conversationExcerpt: '"You are worthless" — multiple chat messages directed at a user.',
      ipAddress: '213.14.77.38',
      location: 'Leeds, UK',
      associatedReports: 1,
      lastActive: '2025-11-12',
      evidence: ['Chat-Log-1.txt', 'Chat-Log-2.txt', 'Complaint-Letter.pdf'],
      evidenceContent: {
        'Chat-Log-1.txt': `2025-11-10 14:22 - John Doe: You are worthless
2025-11-10 14:23 - System: Message flagged
2025-11-10 14:24 - John Doe: Nobody wants you here
2025-11-10 14:25 - Sarah Lee: Please stop this
2025-11-10 14:26 - John Doe: Get out of our community
2025-11-10 14:27 - Admin: User warned`,
        'Chat-Log-2.txt': `2025-11-11 09:15 - John Doe: You're a disgrace
2025-11-11 09:16 - John Doe: Everyone agrees
2025-11-11 09:18 - Mike Torres: This is harassment
2025-11-11 09:20 - John Doe: I don't care
2025-11-11 09:22 - Admin: Escalated to moderation`,
        'Complaint-Letter.pdf': '[PDF Document - Formal complaint from affected user]'
      },
      actions: ['Banned', 'Email Sent'],
    },
    {
      id: 'RPT-004',
      reportedUser: 'Frank Miller',
      userId: 'USER-3456',
      reportedBy: 'Grace Lee',
      reporterContact: 'grace.lee@example.com',
      reportDate: '2025-11-13 11:03',
      issue: 'Multiple duplicate accounts',
      severity: 'Low',
      status: 'Pending',
      description: 'User appears to have created multiple accounts to manipulate voting.',
      conversationExcerpt: null,
      ipAddress: '45.33.21.8',
      location: 'Bristol, UK',
      associatedReports: 3,
      lastActive: '2025-11-11',
      evidence: ['Account-List.jpg', 'IP-Analysis.pdf'],
      evidenceContent: {
        'Account-List.jpg': '[Image - List of flagged accounts with matching details]',
        'IP-Analysis.pdf': '[PDF Document - IP tracking analysis showing same network for 3 accounts]'
      },
      actions: [],
    },
    {
      id: 'RPT-005',
      reportedUser: 'Henry Clark',
      userId: 'USER-7890',
      reportedBy: 'Iris Johnson',
      reporterContact: 'iris.johnson@example.com',
      reportDate: '2025-11-12 15:28',
      issue: 'Plagiarized project description',
      severity: 'Medium',
      status: 'Approved',
      description: 'Project description copied directly from another student\'s submission without attribution.',
      conversationExcerpt: null,
      ipAddress: '91.102.11.56',
      location: 'London, UK',
      associatedReports: 1,
      lastActive: '2025-11-05',
      evidence: ['Original-Project.pdf', 'Plagiarized-Project.pdf', 'Similarity-Report.pdf'],
      evidenceContent: {
        'Original-Project.pdf': '[PDF - Original project by another student dated 2024-09-01]',
        'Plagiarized-Project.pdf': '[PDF - Flagged project dated 2025-01-15 with identical content]',
        'Similarity-Report.pdf': '[PDF - 98% similarity match report from plagiarism detector]'
      },
      actions: ['Warning Issued'],
    },
  ];

  // Mock users database for demo moderation actions
  const initialUsers = {
    'USER-1234': {
      id: 'USER-1234',
      name: 'John Doe',
      email: 'john.doe@example.com',
      status: 'Active',
      registered: '2024-03-12',
      lastActive: '2025-11-15',
      projects: 3,
      bio: 'Student studying computer science. Interested in community projects.'
    },
    'USER-5678': {
      id: 'USER-5678',
      name: 'Bob Johnson',
      email: 'bob.johnson@example.com',
      status: 'Active',
      registered: '2023-08-01',
      lastActive: '2025-11-10',
      projects: 6,
      bio: 'Claims management background; now crowdfunding projects.'
    },
    'USER-9012': {
      id: 'USER-9012',
      name: 'Diana Prince',
      email: 'diana.prince@example.com',
      status: 'Banned',
      registered: '2022-12-05',
      lastActive: '2025-11-12',
      projects: 1,
      bio: 'Account suspended due to prior harassment policy violations.'
    },
    'USER-3456': {
      id: 'USER-3456',
      name: 'Frank Miller',
      email: 'frank.miller@example.com',
      status: 'Active',
      registered: '2024-06-20',
      lastActive: '2025-11-11',
      projects: 0,
      bio: 'Suspected duplicate accounts; under investigation.'
    },
    'USER-7890': {
      id: 'USER-7890',
      name: 'Henry Clark',
      email: 'henry.clark@example.com',
      status: 'Active',
      registered: '2021-07-30',
      lastActive: '2025-11-05',
      projects: 2,
      bio: 'Has prior warning for plagiarism.'
    }
  };

  const [reports, setReports] = useState(initialReports);
  const [users, setUsers] = useState(initialUsers);
  const [selectedReport, setSelectedReport] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterSeverity, setFilterSeverity] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState(null);
  const [confirmMessage, setConfirmMessage] = useState('');
  const [viewingEvidence, setViewingEvidence] = useState(null);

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
    if (!selectedReport) return;

    const updatedReports = reports.map((r) => {
      if (r.id !== selectedReport.id) return r;
      let newActions = [...r.actions];
      let newStatus = r.status;

      if (modalAction === 'ban') {
        newActions.push('Banned');
        newStatus = 'Resolved';
      } else if (modalAction === 'delete') {
        newActions.push('Account Deleted');
        newStatus = 'Resolved';
      } else if (modalAction === 'approve') {
        newActions.push('Approved');
        newStatus = 'Approved';
      } else if (modalAction === 'reject') {
        newActions.push('Rejected');
        newStatus = 'Resolved';
      } else if (modalAction === 'warning') {
        newActions.push('Warning Issued');
        newStatus = 'Resolved';
      }

      return { ...r, actions: newActions, status: newStatus };
    });

    setReports(updatedReports);

    // Apply changes to mock user DB when banning or deleting
    if (modalAction === 'ban' || modalAction === 'delete') {
      const uid = selectedReport.userId;
      setUsers((prev) => {
        const copy = { ...prev };
        if (copy[uid]) {
          copy[uid] = {
            ...copy[uid],
            status: modalAction === 'ban' ? 'Banned' : 'Deleted',
            lastAction: modalAction === 'ban' ? 'Banned by moderator' : 'Account deleted by moderator',
          };
        }
        return copy;
      });
    }

    // Friendly feedback
    if (modalAction === 'ban') alert(`✓ User ${selectedReport.reportedUser} has been banned.`);
    if (modalAction === 'delete') alert(`✓ Account for ${selectedReport.reportedUser} has been deleted.`);
    if (modalAction === 'approve') alert(`✓ Report ${selectedReport.id} has been approved.`);
    if (modalAction === 'reject') alert(`✓ Report ${selectedReport.id} has been rejected.`);
    if (modalAction === 'warning') alert(`✓ Warning sent to ${selectedReport.reportedUser}.`);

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
                  <button
                    className="btn-quick ban"
                    title={`Ban ${report.reportedUser}`}
                    onClick={() => handleActionClick('ban', report)}
                  >
                    🚫
                  </button>
                  <button
                    className="btn-quick delete"
                    title={`Delete ${report.reportedUser}`}
                    onClick={() => handleActionClick('delete', report)}
                  >
                    🗑️
                  </button>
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

          {/* User Mini-Profile */}
          <div className="details-section">
            <h4>User Profile</h4>
            {users[selectedReport.userId] ? (
              <div className="user-profile">
                <div className="profile-row">
                  <div>
                    <strong>{users[selectedReport.userId].name}</strong>
                    <div className="subtle">{users[selectedReport.userId].email}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="status-badge" style={{ backgroundColor: users[selectedReport.userId].status === 'Active' ? '#2ecc71' : users[selectedReport.userId].status === 'Banned' ? '#e74c3c' : '#95a5a6' }}>
                      {users[selectedReport.userId].status}
                    </div>
                    <div className="subtle">Registered: {users[selectedReport.userId].registered}</div>
                  </div>
                </div>
                <div className="profile-details">
                  <div className="detail-item">
                    <span className="detail-label">Last Active:</span>
                    <span className="detail-value">{users[selectedReport.userId].lastActive}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Projects:</span>
                    <span className="detail-value">{users[selectedReport.userId].projects}</span>
                  </div>
                  <div className="detail-item" style={{ gridColumn: '1 / -1' }}>
                    <span className="detail-label">Bio:</span>
                    <span className="detail-value">{users[selectedReport.userId].bio}</span>
                  </div>
                </div>
              </div>
            ) : (
              <p>User profile not found.</p>
            )}
          </div>

          {/* Additional Report Metadata */}
          <div className="details-section">
            <h4>Report Metadata</h4>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Reporter Contact:</span>
                <span className="detail-value">{selectedReport.reporterContact || '—'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">IP Address:</span>
                <span className="detail-value">{selectedReport.ipAddress || '—'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Location:</span>
                <span className="detail-value">{selectedReport.location || '—'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Associated Reports:</span>
                <span className="detail-value">{selectedReport.associatedReports ?? 0}</span>
              </div>
            </div>

            {selectedReport.conversationExcerpt && (
              <div style={{ marginTop: 12 }}>
                <strong>Conversation Excerpt</strong>
                <div className="description-text" style={{ marginTop: 8 }}>{selectedReport.conversationExcerpt}</div>
              </div>
            )}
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
                    <button
                      className="btn-view-evidence"
                      onClick={() => setViewingEvidence({ reportId: selectedReport.id, fileName: file })}
                    >
                      View
                    </button>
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

      {/* ============ EVIDENCE VIEWER MODAL ============ */}
      {viewingEvidence && selectedReport && (
        <div className="modal-overlay">
          <div className="modal-content evidence-modal">
            <div className="evidence-header">
              <h3>{viewingEvidence.fileName}</h3>
              <button className="btn-close" onClick={() => setViewingEvidence(null)}>
                ✕
              </button>
            </div>
            <div className="evidence-viewer">
              {selectedReport.evidenceContent && selectedReport.evidenceContent[viewingEvidence.fileName] ? (
                (() => {
                  const content = selectedReport.evidenceContent[viewingEvidence.fileName];
                  const isImage = viewingEvidence.fileName.endsWith('.png') || viewingEvidence.fileName.endsWith('.jpg');
                  const isPdf = viewingEvidence.fileName.endsWith('.pdf');
                  const isLink = viewingEvidence.fileName === 'Project-Link';
                  const isChatLog = viewingEvidence.fileName.endsWith('.txt');

                  if (isChatLog) {
                    return (
                      <div className="chatlog-viewer">
                        {content.split('\n').map((line, idx) => (
                          <div key={idx} className="chatlog-line">
                            {line}
                          </div>
                        ))}
                      </div>
                    );
                  } else if (isImage) {
                    return <div className="evidence-placeholder image-placeholder">{content}</div>;
                  } else if (isPdf) {
                    return <div className="evidence-placeholder pdf-placeholder">{content}</div>;
                  } else if (isLink) {
                    return (
                      <div className="evidence-placeholder link-placeholder">
                        <p>{content}</p>
                        <a href={content} target="_blank" rel="noopener noreferrer" className="external-link">
                          Open Link →
                        </a>
                      </div>
                    );
                  } else {
                    return <div className="evidence-placeholder">{content}</div>;
                  }
                })()
              ) : (
                <div className="evidence-placeholder">Content not available</div>
              )}
            </div>
            <div className="modal-buttons">
              <button className="btn btn-secondary" onClick={() => setViewingEvidence(null)}>
                Close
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
