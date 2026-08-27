'use client';
import React, { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import Modal from './Modal';
import ConfirmModal from './ConfirmModal';

export default function FAQManager() {
  const { data, addItem, updateItem, deleteItem } = useSiteData();
  const faqs = data.faqs || [];

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [itemToDelete, setItemToDelete] = useState<any | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    q: '',
    a: '',
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      q: '',
      a: '',
    });
    setModalOpen(true);
  };

  const openEditModal = (faq: any) => {
    setEditingItem(faq);
    setFormData({
      q: faq.q,
      a: faq.a,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      q: formData.q,
      a: formData.a,
    };

    if (editingItem) {
      // Find index or use question text as key
      const ok = await updateItem('faqs', editingItem.q, payload);
      if (ok) showToast('FAQ updated!');
    } else {
      const ok = await addItem('faqs', payload);
      if (ok) showToast('New FAQ created!');
    }
    setModalOpen(false);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    const ok = await deleteItem('faqs', itemToDelete.q);
    if (ok) showToast('FAQ removed.');
    setDeleteConfirmOpen(false);
    setItemToDelete(null);
  };

  const filtered = faqs.filter(
    (f: any) =>
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="crud-container">
      {toast && <div className="admin-toast">{toast}</div>}

      <div className="crud-header">
        <div>
          <h2 className="crud-title">Frequently Asked Questions (FAQ)</h2>
          <p className="crud-subtitle">
            Manage public FAQs regarding pricing, Dhaka office hours, security, payments, and warranties. ({faqs.length} Total)
          </p>
        </div>
        <button className="btn-primary-admin" onClick={openCreateModal}>
          <span>➕</span> Add New FAQ
        </button>
      </div>

      <div className="crud-toolbar">
        <div className="search-bar">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search FAQs by question or answer keywords..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="faqs-list">
        {filtered.map((faq: any, idx: number) => (
          <div key={idx} className="faq-item-card">
            <div className="faq-header">
              <span className="faq-number">Q{idx + 1}</span>
              <h3 className="faq-question">{faq.q}</h3>
              <div className="card-actions">
                <button
                  className="btn-icon edit"
                  title="Edit FAQ"
                  onClick={() => openEditModal(faq)}
                >
                  ✏️
                </button>
                <button
                  className="btn-icon delete"
                  title="Delete FAQ"
                  onClick={() => {
                    setItemToDelete(faq);
                    setDeleteConfirmOpen(true);
                  }}
                >
                  🗑️
                </button>
              </div>
            </div>

            <p className="faq-answer">{faq.a}</p>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No FAQs match your search query.</p>
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit FAQ' : 'Add FAQ Question'}
      >
        <form onSubmit={handleSave} className="crud-form">
          <div className="form-group">
            <label>Question *</label>
            <input
              type="text"
              required
              placeholder="e.g. Do you accept payments in Bangladeshi Taka (BDT)?"
              value={formData.q}
              onChange={(e) => setFormData({ ...formData, q: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Answer *</label>
            <textarea
              rows={5}
              required
              placeholder="Detailed clear response for clients..."
              value={formData.a}
              onChange={(e) => setFormData({ ...formData, a: e.target.value })}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary-admin">
              {editingItem ? 'Save Changes' : 'Create FAQ'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteConfirmOpen}
        title="Delete FAQ"
        message="Are you sure you want to remove this question from the public site?"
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
        .crud-toolbar {
          display: flex;
          gap: 1rem;
        }
        .search-bar {
          flex: 1;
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
        .faqs-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .faq-item-card {
          background: rgba(13, 20, 36, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          transition: all 0.2s;
        }
        .faq-item-card:hover {
          border-color: rgba(108, 99, 255, 0.35);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
        }
        .faq-header {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }
        .faq-number {
          background: rgba(108, 99, 255, 0.15);
          color: #a5b4fc;
          font-weight: 800;
          font-size: 0.8rem;
          padding: 4px 8px;
          border-radius: 6px;
          flex-shrink: 0;
        }
        .faq-question {
          font-size: 1.05rem;
          font-weight: 700;
          color: white;
          flex: 1;
          margin: 0;
          line-height: 1.35;
        }
        .card-actions {
          display: flex;
          gap: 6px;
          flex-shrink: 0;
        }
        .btn-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
        }
        .btn-icon.edit:hover { background: rgba(0, 212, 255, 0.2); }
        .btn-icon.delete:hover { background: rgba(239, 68, 68, 0.2); }
        .faq-answer {
          font-size: 0.88rem;
          color: #94a3b8;
          line-height: 1.65;
          padding-left: 2.25rem;
        }
        .crud-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .form-group label {
          font-size: 0.8rem;
          font-weight: 600;
          color: #cbd5e1;
          text-transform: uppercase;
        }
        .form-group input,
        .form-group textarea {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          padding: 10px 14px;
          color: white;
          font-size: 0.9rem;
          outline: none;
          font-family: inherit;
        }
        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          margin-top: 1rem;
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
