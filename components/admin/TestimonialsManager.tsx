'use client';
import React, { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import Modal from './Modal';
import ConfirmModal from './ConfirmModal';

export default function TestimonialsManager() {
  const { data, addItem, updateItem, deleteItem } = useSiteData();
  const testimonials = data.testimonials || [];

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [itemToDelete, setItemToDelete] = useState<any | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    id: 0,
    name: '',
    role: '',
    avatar: 'RI',
    rating: 5,
    text: '',
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      id: Date.now(),
      name: '',
      role: '',
      avatar: 'CL',
      rating: 5,
      text: '',
    });
    setModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setEditingItem(item);
    setFormData({
      id: item.id,
      name: item.name,
      role: item.role,
      avatar: item.avatar || 'CL',
      rating: item.rating || 5,
      text: item.text,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    let av = formData.avatar;
    if (!av && formData.name) {
      av = formData.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }

    const payload = {
      id: editingItem ? editingItem.id : Date.now(),
      name: formData.name,
      role: formData.role,
      avatar: av,
      rating: Number(formData.rating),
      text: formData.text,
    };

    if (editingItem) {
      const ok = await updateItem('testimonials', editingItem.id, payload);
      if (ok) showToast('Testimonial updated!');
    } else {
      const ok = await addItem('testimonials', payload);
      if (ok) showToast('New testimonial created!');
    }
    setModalOpen(false);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    const ok = await deleteItem('testimonials', itemToDelete.id);
    if (ok) showToast('Testimonial deleted.');
    setDeleteConfirmOpen(false);
    setItemToDelete(null);
  };

  const filtered = testimonials.filter(
    (t: any) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.role.toLowerCase().includes(search.toLowerCase()) ||
      t.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="crud-container">
      {toast && <div className="admin-toast">{toast}</div>}

      <div className="crud-header">
        <div>
          <h2 className="crud-title">Testimonials & Client Feedback</h2>
          <p className="crud-subtitle">
            Manage enterprise client endorsements, ratings, and quotes. ({testimonials.length} Reviews)
          </p>
        </div>
        <button className="btn-primary-admin" onClick={openCreateModal}>
          <span>➕</span> Add Testimonial
        </button>
      </div>

      <div className="crud-toolbar">
        <div className="search-bar">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search testimonials by client name, company, quote..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="cards-grid">
        {filtered.map((item: any) => (
          <div key={item.id} className="testimonial-card">
            <div className="card-top">
              <div className="avatar-wrap">{item.avatar || 'CL'}</div>
              <div className="card-actions">
                <button
                  className="btn-icon edit"
                  title="Edit Review"
                  onClick={() => openEditModal(item)}
                >
                  ✏️
                </button>
                <button
                  className="btn-icon delete"
                  title="Delete Review"
                  onClick={() => {
                    setItemToDelete(item);
                    setDeleteConfirmOpen(true);
                  }}
                >
                  🗑️
                </button>
              </div>
            </div>

            <div className="rating-stars">
              {Array.from({ length: item.rating || 5 }).map((_, i) => (
                <span key={i} className="star">
                  ★
                </span>
              ))}
            </div>

            <p className="card-text">"{item.text}"</p>

            <div className="client-footer">
              <h4 className="client-name">{item.name}</h4>
              <p className="client-role">{item.role}</p>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No testimonials match your query.</p>
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit Testimonial' : 'Add Testimonial'}
      >
        <form onSubmit={handleSave} className="crud-form">
          <div className="form-row-2">
            <div className="form-group">
              <label>Client Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Rafiqul Islam"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Avatar Initials</label>
              <input
                type="text"
                placeholder="e.g. RI"
                maxLength={4}
                value={formData.avatar}
                onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Role & Organization *</label>
              <input
                type="text"
                required
                placeholder="e.g. Managing Director, CarePoint Health"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Rating (Stars)</label>
              <select
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
              >
                <option value={5}>★★★★★ (5 Stars)</option>
                <option value={4}>★★★★☆ (4 Stars)</option>
                <option value={3}>★★★☆☆ (3 Stars)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Client Feedback Quote *</label>
            <textarea
              rows={4}
              required
              placeholder="What did the client say about Deepmind Soft?"
              value={formData.text}
              onChange={(e) => setFormData({ ...formData, text: e.target.value })}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary-admin">
              {editingItem ? 'Save Changes' : 'Add Testimonial'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteConfirmOpen}
        title="Delete Testimonial"
        message={`Are you sure you want to delete testimonial from '${itemToDelete?.name}'?`}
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
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.25rem;
        }
        .testimonial-card {
          background: rgba(13, 20, 36, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          transition: all 0.2s;
        }
        .testimonial-card:hover {
          border-color: rgba(108, 99, 255, 0.35);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        }
        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .avatar-wrap {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: rgba(0, 212, 255, 0.15);
          border: 1px solid rgba(0, 212, 255, 0.3);
          color: #00d4ff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1rem;
        }
        .card-actions {
          display: flex;
          gap: 6px;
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
        .rating-stars {
          color: #f59e0b;
          font-size: 1.1rem;
          letter-spacing: 2px;
        }
        .card-text {
          font-size: 0.85rem;
          color: #cbd5e1;
          line-height: 1.6;
          font-style: italic;
          flex: 1;
        }
        .client-footer {
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          padding-top: 0.75rem;
        }
        .client-name {
          font-size: 0.95rem;
          font-weight: 700;
          color: white;
        }
        .client-role {
          font-size: 0.75rem;
          color: #64748b;
        }
        .crud-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .form-row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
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
        .form-group select,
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
        .form-group select option {
          background: #0f172a;
          color: white;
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
