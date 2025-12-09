import React, { useState } from 'react';

function Sponsors() {
  const initialSponsors = [
    {
      id: 'SPNSR-001',
      companyName: 'TechCorp Industries',
      contactName: 'Robert Williams',
      email: 'robert.williams@techcorp.com',
      phone: '+44 20 1234 5678',
      appliedDate: '2025-11-18',
      budgetRange: '$50,000 - $100,000',
      focusArea: 'Computer Science & Engineering',
      website: 'https://techcorp.example.com',
      description: 'Leading tech company committed to nurturing young talent in STEM fields.',
      status: 'Pending',
      documents: ['Registration-Certificate.pdf', 'Tax-ID-Verification.pdf', 'Company-Profile.pdf'],
      verificationNotes: 'Company verified through business registry. All documents received.',
    },
    {
      id: 'SPNSR-002',
      companyName: 'GreenLeaf Foundation',
      contactName: 'Sarah Thompson',
      email: 'sarah@greenleaf.org',
      phone: '+44 121 9876 5432',
      appliedDate: '2025-11-17',
      budgetRange: '$10,000 - $25,000',
      focusArea: 'Environmental Studies',
      website: 'https://greenleaf.example.com',
      description: 'Non-profit organization dedicated to funding environmental research and sustainability projects.',
      status: 'Pending',
      documents: ['Charity-Registration.pdf', 'Annual-Report-2024.pdf', 'Board-Members-List.pdf'],
      verificationNotes: 'Charity status confirmed. Background check in progress.',
    },
    {
      id: 'SPNSR-003',
      companyName: 'FinanceHub Ltd',
      contactName: 'Michael Chen',
      email: 'michael@financehub.co.uk',
      phone: '+44 207 555 0123',
      appliedDate: '2025-11-16',
      budgetRange: '$75,000 - $150,000',
      focusArea: 'Business & Finance',
      website: 'https://financehub.example.com',
      description: 'Financial services company investing in next generation of business leaders.',
      status: 'Pending',
      documents: ['Company-Incorporation.pdf', 'Financial-Statements.pdf', 'Insurance-Certificate.pdf'],
      verificationNotes: 'Financial statements verified. Ready for approval.',
    },
    {
      id: 'SPNSR-004',
      companyName: 'HealthFirst Pharmaceuticals',
      contactName: 'Dr. Jessica Brown',
      email: 'jessica@healthfirst.com',
      phone: '+44 161 234 5678',
      appliedDate: '2025-11-15',
      budgetRange: '$100,000 - $200,000',
      focusArea: 'Medical & Healthcare',
      website: 'https://healthfirst.example.com',
      description: 'Pharmaceutical company committed to sponsoring medical research and healthcare education.',
      status: 'Under Review',
      documents: ['License-Certificate.pdf', 'FDA-Compliance.pdf', 'Previous-Sponsorships.pdf'],
      verificationNotes: 'Awaiting additional background information.',
    },
    {
      id: 'SPNSR-005',
      companyName: 'Creative Studios Inc',
      contactName: 'Emma Davis',
      email: 'emma@creativestudios.co.uk',
      phone: '+44 203 111 2222',
      appliedDate: '2025-11-14',
      budgetRange: '$15,000 - $35,000',
      focusArea: 'Arts & Design',
      website: 'https://creativestudios.example.com',
      description: 'Digital creative agency supporting emerging talent in arts and design.',
      status: 'Pending',
      documents: ['Business-License.pdf', 'Portfolio.pdf', 'Client-References.pdf'],
      verificationNotes: 'All documents verified. Portfolio reviewed.',
    },
  ];

  const [sponsors, setSponsors] = useState(initialSponsors);
  const [selectedSponsor, setSelectedSponsor] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState(null);
  const [confirmMessage, setConfirmMessage] = useState('');

  const statusColors = { Pending: '#95a5a6', 'Under Review': '#f39c12', Approved: '#2ecc71', Rejected: '#e74c3c' };

  const filteredSponsors = sponsors.filter(s => filterStatus === 'All' || s.status === filterStatus);

  const handleActionClick = (action, sponsor) => {
    setModalAction(action);
    setSelectedSponsor(sponsor);
    if (action === 'approve') setConfirmMessage(`Approve ${sponsor.companyName}?`);
    if (action === 'reject') setConfirmMessage(`Reject ${sponsor.companyName}?`);
    if (action === 'review') setConfirmMessage(`Move ${sponsor.companyName} to Under Review?`);
    setShowModal(true);
  };

  const confirmAction = () => {
    if (!selectedSponsor) return;
    const updatedSponsors = sponsors.map(s => {
      if (s.id !== selectedSponsor.id) return s;
      if (modalAction === 'approve') return { ...s, status: 'Approved' };
      if (modalAction === 'reject') return { ...s, status: 'Rejected' };
      if (modalAction === 'review') return { ...s, status: 'Under Review' };
      return s;
    });
    setSponsors(updatedSponsors);
    alert(`✓ Action completed for ${selectedSponsor.companyName}`);
    setShowModal(false);
    setModalAction(null);
  };

  return (
    <>
      <div className="header"><h2>Sponsor Approvals</h2></div>
      <div className="card filters-card">
        <h3>Filter</h3>
        <div className="filters-grid">
          <div className="filter-group">
            <label>Status:</label>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option>All</option><option>Pending</option><option>Under Review</option><option>Approved</option><option>Rejected</option>
            </select>
          </div>
        </div>
      </div>
      <div className="card">
        <h3>Sponsors ({filteredSponsors.length})</h3>
        <div className="sponsors-list">
          {filteredSponsors.map(sponsor => (
            <div key={sponsor.id} className="sponsor-row">
              <div className="sponsor-row-content">
                <div className="sponsor-header">
                  <div className="sponsor-company">{sponsor.companyName}</div>
                  <span className="status-badge" style={{ backgroundColor: statusColors[sponsor.status] }}>{sponsor.status}</span>
                </div>
                <div className="sponsor-info-grid">
                  <div className="info-item">
                    <span className="info-label">Contact:</span>
                    <span className="info-value">{sponsor.contactName}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Email:</span>
                    <span className="info-value"><a href={`mailto:${sponsor.email}`}>{sponsor.email}</a></span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Budget:</span>
                    <span className="info-value">{sponsor.budgetRange}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Focus:</span>
                    <span className="info-value">{sponsor.focusArea}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Applied:</span>
                    <span className="info-value">{sponsor.appliedDate}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Phone:</span>
                    <span className="info-value">{sponsor.phone}</span>
                  </div>
                </div>
              </div>
              <div className="sponsor-row-actions">
                <button className="btn-action approve" onClick={() => handleActionClick('approve', sponsor)} title="Approve">✓</button>
                <button className="btn-action review" onClick={() => handleActionClick('review', sponsor)} title="Request more info">⋯</button>
                <button className="btn-action reject" onClick={() => handleActionClick('reject', sponsor)} title="Reject">✕</button>
                <button className="btn-view" onClick={() => setSelectedSponsor(sponsor)}>Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selectedSponsor && (
        <div className="card sponsor-details-card">
          <div className="details-header"><h3>Sponsor: {selectedSponsor.id}</h3><button className="btn-close" onClick={() => setSelectedSponsor(null)}>✕</button></div>
          <div className="details-section">
            <h4>Company Info</h4>
            <div className="details-grid">
              <div className="detail-item"><span className="detail-label">Name:</span><span>{selectedSponsor.companyName}</span></div>
              <div className="detail-item"><span className="detail-label">Website:</span><span><a href={selectedSponsor.website} target="_blank" rel="noreferrer">{selectedSponsor.website}</a></span></div>
              <div className="detail-item"><span className="detail-label">Budget:</span><span>{selectedSponsor.budgetRange}</span></div>
              <div className="detail-item"><span className="detail-label">Focus:</span><span>{selectedSponsor.focusArea}</span></div>
            </div>
          </div>
          <div className="details-section">
            <h4>Contact</h4>
            <div className="details-grid">
              <div className="detail-item"><span className="detail-label">Name:</span><span>{selectedSponsor.contactName}</span></div>
              <div className="detail-item"><span className="detail-label">Email:</span><span><a href={`mailto:${selectedSponsor.email}`}>{selectedSponsor.email}</a></span></div>
              <div className="detail-item"><span className="detail-label">Phone:</span><span>{selectedSponsor.phone}</span></div>
            </div>
          </div>
          <div className="details-section"><h4>About</h4><p className="description-text">{selectedSponsor.description}</p></div>
          <div className="details-section"><h4>Notes</h4><div className="verification-box"><p>{selectedSponsor.verificationNotes}</p></div></div>
          <div className="details-section"><h4>Documents</h4><div className="documents-list">{selectedSponsor.documents.map((doc, i) => (<div key={i} className="document-item"><span>📄</span><span>{doc}</span><button className="btn-view-doc">DL</button></div>))}</div></div>
          <div className="details-section action-buttons-section"><h4>Actions</h4><div className="button-grid"><button className="btn btn-approve" onClick={() => handleActionClick('approve', selectedSponsor)}>✓ Approve</button><button className="btn btn-review" onClick={() => handleActionClick('review', selectedSponsor)}>⋯ Review</button><button className="btn btn-reject" onClick={() => handleActionClick('reject', selectedSponsor)}>✕ Reject</button></div></div>
        </div>
      )}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Confirm</h3>
            <p>{confirmMessage}</p>
            <div className="modal-buttons"><button className="btn btn-confirm" onClick={confirmAction}>Confirm</button><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button></div>
          </div>
        </div>
      )}
    </>
  );
}

export default Sponsors;
