'use client';
import React, { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import Modal from './Modal';
import ConfirmModal from './ConfirmModal';

export default function InquiriesManager() {
  const { data, updateItem, deleteItem } = useSiteData();
  const inquiries = data.inquiries || [];
  const subscribers = data.subscribers || [];

  const [activeTab, setActiveTab] = useState<'inquiries' | 'subscribers'>('inquiries');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [viewingInquiry, setViewingInquiry] = useState<any | null>(null);
  const [itemToDelete, setItemToDelete] = useState<any | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleStatusChange = async (inq: any, newStatus: 'new' | 'read' | 'replied' | 'archived') => {
    const ok = await updateItem('inquiries', inq.id, { ...inq, status: newStatus });
    if (ok) {
      showToast(`Status updated to '${newStatus}'`);
      if (viewingInquiry && viewingInquiry.id === inq.id) {
        setViewingInquiry({ ...viewingInquiry, status: newStatus });
      }
    }
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    const collection = activeTab === 'inquiries' ? 'inquiries' : 'subscribers';
    const ok = await deleteItem(collection, itemToDelete.id);
    if (ok) showToast('Item deleted.');
    setDeleteConfirmOpen(false);
    setItemToDelete(null);
    if (viewingInquiry && viewingInquiry.id === itemToDelete.id) {
      setViewingInquiry(null);
    }
  };

  const copyEmailsToClipboard = () => {
    const list = subscribers.map((s: any) => s.email).join(', ');
    navigator.clipboard.writeText(list);
    showToast('Copied all subscriber emails to clipboard!');
  };

  const filteredInquiries = inquiries.filter((inq: any) => {
    const matchesStatus = filterStatus === 'all' || inq.status === filterStatus;
    const matchesSearch =
      inq.name.toLowerCase().includes(search.toLowerCase()) ||
      inq.email.toLowerCase().includes(search.toLowerCase()) ||
      (inq.company && inq.company.toLowerCase().includes(search.toLowerCase())) ||
      (inq.service && inq.service.toLowerCase().includes(search.toLowerCase())) ||
      inq.message.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const filteredSubscribers = subscribers.filter((s: any) =>
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="crud-container">
      {toast && <div className="admin-toast">{toast}</div>}

      <div className="crud-header">
        <div>
          <h2 className="crud-title">Inquiries & Newsletter Inbox</h2>
          <p className="crud-subtitle">
            Track client leads, project RFQs from Bangladesh & international companies, and subscriber lists.
          </p>
        </div>
        {activeTab === 'subscribers' && (
          <button className="btn-primary-admin" onClick={copyEmailsToClipboard}>
            📋 Copy All Emails
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="inbox-tabs">
        <button
          className={`tab-btn ${activeTab === 'inquiries' ? 'active' : ''}`}
          onClick={() => setActiveTab('inquiries')}
        >
          📨 Client Inquiries ({inquiries.length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'subscribers' ? 'active' : ''}`}
          onClick={() => setActiveTab('subscribers')}
        >
          📬 Newsletter Subscribers ({subscribers.length})
        </button>
      </div>

      {/* Inquiries View */}
      {activeTab === 'inquiries' && (
        <>
          <div className="crud-toolbar">
            <div className="search-bar">
              <span>🔍</span>
              <input
                type="text"
                placeholder="Search leads by name, email, company, service..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="status-filters">
              {['all', 'new', 'read', 'replied'].map((st) => (
                <button
                  key={st}
                  className={`status-btn ${filterStatus === st ? 'active' : ''}`}
                  onClick={() => setFilterStatus(st)}
                >
                  {st.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="inquiries-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Service & Budget</th>
                  <th>Message Preview</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInquiries.map((inq: any) => (
                  <tr
                    key={inq.id}
                    className={`table-row ${inq.status === 'new' ? 'row-new' : ''}`}
                    onClick={() => {
                      setViewingInquiry(inq);
                      if (inq.status === 'new') handleStatusChange(inq, 'read');
                    }}
                  >
                    <td>
                      <div className="client-cell">
                        <span className="client-name-bold">{inq.name}</span>
                        <span className="client-email-sub">{inq.email}</span>
                        {inq.phone && <span className="client-phone-sub">📞 {inq.phone}</span>}
                      </div>
                    </td>
                    <td>
                      <div className="service-cell">
                        <span className="service-tag-badge">{inq.service || 'General'}</span>
                        <span className="budget-tag">{inq.budget || 'N/A'}</span>
                      </div>
                    </td>
                    <td>
                      <p className="message-snippet">{inq.message}</p>
                    </td>
                    <td>
                      <span className="date-cell">
                        {inq.createdAt
                          ? new Date(inq.createdAt).toLocaleDateString(undefined, {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })
                          : 'Recent'}
                      </span>
                    </td>
                    <td>
                      <span className={`status-pill ${inq.status}`}>
                        {inq.status || 'new'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }} onClick={(e) => e.stopPropagation()}>
                      <div className="table-actions">
                        <button
                          className="btn-icon view"
                          title="View Details"
                          onClick={() => setViewingInquiry(inq)}
                        >
                          👁️
                        </button>
                        <button
                          className="btn-icon delete"
                          title="Delete Lead"
                          onClick={() => {
                            setItemToDelete(inq);
                            setDeleteConfirmOpen(true);
                          }}
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredInquiries.length === 0 && (
            <div className="empty-state">
              <p>No inquiries found matching your filters.</p>
            </div>
          )}
        </>
      )}

      {/* Subscribers View */}
      {activeTab === 'subscribers' && (
        <>
          <div className="crud-toolbar">
            <div className="search-bar">
              <span>🔍</span>
              <input
                type="text"
                placeholder="Search subscriber emails..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="inquiries-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Subscriber Email</th>
                  <th>Subscribed On</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubscribers.map((sub: any) => (
                  <tr key={sub.id}>
                    <td>
                      <span className="subscriber-email">✉️ {sub.email}</span>
                    </td>
                    <td>
                      <span className="date-cell">
                        {sub.subscribedAt
                          ? new Date(sub.subscribedAt).toLocaleDateString(undefined, {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })
                          : 'Recent'}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        className="btn-icon delete"
                        title="Remove Subscriber"
                        onClick={() => {
                          setItemToDelete(sub);
                          setDeleteConfirmOpen(true);
                        }}
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredSubscribers.length === 0 && (
            <div className="empty-state">
              <p>No newsletter subscribers found.</p>
            </div>
          )}
        </>
      )}

      {/* View Inquiry Modal */}
      <Modal
        isOpen={Boolean(viewingInquiry)}
        onClose={() => setViewingInquiry(null)}
        title="Client Inquiry Details"
      >
        {viewingInquiry && (
          <div className="inquiry-detail-modal">
            <div className="detail-header-card">
              <div>
                <h3 className="detail-client-name">{viewingInquiry.name}</h3>
                <p className="detail-company">
                  {viewingInquiry.company || 'Individual / Startup'}
                </p>
              </div>
              <div className="status-dropdown-wrap">
                <label>Status:</label>
                <select
                  value={viewingInquiry.status || 'new'}
                  onChange={(e) =>
                    handleStatusChange(viewingInquiry, e.target.value as any)
                  }
                >
                  <option value="new">🔴 New</option>
                  <option value="read">🟡 Read</option>
                  <option value="replied">🟢 Replied</option>
                  <option value="archived">⚪ Archived</option>
                </select>
              </div>
            </div>

            <div className="detail-grid">
              <div className="detail-field">
                <span className="field-label">Email:</span>
                <a href={`mailto:${viewingInquiry.email}`} className="field-value link">
                  {viewingInquiry.email}
                </a>
              </div>
              <div className="detail-field">
                <span className="field-label">Phone / WhatsApp:</span>
                <span className="field-value">
                  {viewingInquiry.phone || 'Not provided'}
                </span>
              </div>
              <div className="detail-field">
                <span className="field-label">Requested Service:</span>
                <span className="field-value highlight">
                  {viewingInquiry.service || 'General'}
                </span>
              </div>
              <div className="detail-field">
                <span className="field-label">Estimated Budget:</span>
                <span className="field-value">
                  {viewingInquiry.budget || 'Not specified'}
                </span>
              </div>
            </div>

            <div className="detail-message-box">
              <span className="field-label">Project Requirements & Message:</span>
              <p className="detail-message-text">{viewingInquiry.message}</p>
            </div>

            <div className="detail-modal-footer">
              <a
                href={`mailto:${viewingInquiry.email}?subject=Regarding Your Software Inquiry with Deepmind Soft`}
                className="btn-primary-admin"
              >
                📧 Reply via Email
              </a>
              <button
                type="button"
                className="btn-cancel"
                onClick={() => setViewingInquiry(null)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteConfirmOpen}
        title="Confirm Deletion"
        message="Are you sure you want to delete this record permanently?"
        onConfirm={handleDelete}
        onCancel={() => {
          setDeleteConfirmOpen(false);
          setItemToDelete(null);
        }}
      />

      <style jsx>{`
        .crud-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .crud-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .crud-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.25rem;
        }
        .crud-subtitle {
          font-size: 0.85rem;
          color: #94a3b8;
        }
        .inbox-tabs {
          display: flex;
          gap: 0.75rem;
          background: rgba(255, 255, 255, 0.03);
          padding: 6px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          width: fit-content;
        }
        .tab-btn {
          padding: 8px 18px;
          border-radius: 8px;
          background: none;
          border: none;
          color: #94a3b8;
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .tab-btn.active {
          background: rgba(108, 99, 255, 0.25);
          color: white;
        }
        .crud-toolbar {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .search-bar {
          flex: 1;
          min-width: 260px;
          display: flex;
          align-items: center;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          padding: 0 1rem;
        }
        .search-bar input {
          width: 100%;
          background: none;
          border: none;
          padding: 10px 8px;
          color: white;
          font-size: 0.9rem;
          outline: none;
        }
        .status-filters {
          display: flex;
          gap: 6px;
        }
        .status-btn {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #94a3b8;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 0.75rem;
          font-weight: 700;
          cursor: pointer;
        }
        .status-btn.active {
          background: rgba(0, 212, 255, 0.15);
          border-color: #00d4ff;
          color: white;
        }
        .inquiries-table-wrap {
          background: rgba(13, 20, 36, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          overflow-x: auto;
        }
        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 0.88rem;
        }
        .admin-table th {
          background: rgba(255, 255, 255, 0.02);
          padding: 12px 16px;
          color: #94a3b8;
          font-size: 0.78rem;
          text-transform: uppercase;
          font-weight: 600;
          letter-spacing: 0.04em;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .admin-table td {
          padding: 14px 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
          vertical-align: middle;
        }
        .table-row {
          cursor: pointer;
          transition: background 0.15s;
        }
        .table-row:hover {
          background: rgba(255, 255, 255, 0.03);
        }
        .table-row.row-new {
          background: rgba(0, 212, 255, 0.04);
        }
        .client-cell {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .client-name-bold {
          font-weight: 700;
          color: white;
        }
        .client-email-sub,
        .client-phone-sub {
          font-size: 0.75rem;
          color: #94a3b8;
        }
        .service-cell {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .service-tag-badge {
          font-size: 0.75rem;
          color: #a5b4fc;
          font-weight: 600;
        }
        .budget-tag {
          font-size: 0.72rem;
          color: #64748b;
        }
        .message-snippet {
          font-size: 0.82rem;
          color: #cbd5e1;
          max-width: 320px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin: 0;
        }
        .date-cell {
          font-size: 0.78rem;
          color: #64748b;
          white-space: nowrap;
        }
        .status-pill {
          font-size: 0.72rem;
          font-weight: 700;
          padding: 3px 8px;
          border-radius: 6px;
          text-transform: uppercase;
        }
        .status-pill.new {
          background: rgba(239, 68, 68, 0.15);
          color: #f87171;
          border: 1px solid rgba(239, 68, 68, 0.3);
        }
        .status-pill.read {
          background: rgba(245, 158, 11, 0.15);
          color: #fbbf24;
          border: 1px solid rgba(245, 158, 11, 0.3);
        }
        .status-pill.replied {
          background: rgba(16, 185, 129, 0.15);
          color: #34d399;
          border: 1px solid rgba(16, 185, 129, 0.3);
        }
        .status-pill.archived {
          background: rgba(148, 163, 184, 0.15);
          color: #94a3b8;
        }
        .subscriber-email {
          color: white;
          font-weight: 600;
        }
        .table-actions {
          display: flex;
          justify-content: flex-end;
          gap: 6px;
        }
        .btn-icon {
          width: 30px;
          height: 30px;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
        }
        .btn-icon.view:hover { background: rgba(0, 212, 255, 0.2); }
        .btn-icon.delete:hover { background: rgba(239, 68, 68, 0.2); }
        /* Modal inquiry details */
        .inquiry-detail-modal {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .detail-header-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 1rem 1.25rem;
        }
        .detail-client-name {
          font-size: 1.2rem;
          font-weight: 700;
          color: white;
          margin: 0;
        }
        .detail-company {
          font-size: 0.82rem;
          color: #00d4ff;
          margin: 2px 0 0;
        }
        .status-dropdown-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .status-dropdown-wrap label {
          font-size: 0.8rem;
          color: #94a3b8;
        }
        .status-dropdown-wrap select {
          background: #0f172a;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 6px;
          color: white;
          padding: 6px 10px;
          font-size: 0.82rem;
        }
        .detail-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .detail-field {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 8px;
          padding: 10px 12px;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .field-label {
          font-size: 0.72rem;
          color: #64748b;
          text-transform: uppercase;
          font-weight: 700;
        }
        .field-value {
          font-size: 0.9rem;
          color: white;
        }
        .field-value.link {
          color: #00d4ff;
          text-decoration: none;
        }
        .field-value.highlight {
          color: #a5b4fc;
          font-weight: 600;
        }
        .detail-message-box {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .detail-message-text {
          font-size: 0.9rem;
          color: #cbd5e1;
          line-height: 1.6;
          white-space: pre-wrap;
          margin: 0;
        }
        .detail-modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          margin-top: 0.5rem;
        }
        .btn-cancel {
          padding: 10px 20px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #cbd5e1;
          font-weight: 600;
          cursor: pointer;
        }
        .btn-primary-admin {
          padding: 10px 20px;
          border-radius: 8px;
          background: linear-gradient(135deg, #6c63ff, #00d4ff);
          border: none;
          color: white;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          text-decoration: none;
        }
        .admin-toast {
          position: fixed;
          top: 24px;
          right: 24px;
          background: #10b981;
          color: white;
          padding: 12px 20px;
          border-radius: 10px;
          font-weight: 600;
          z-index: 99999;
        }
        .empty-state {
          padding: 3rem;
          text-align: center;
          color: #64748b;
        }
      `}</style>
    </div>
  );
}
