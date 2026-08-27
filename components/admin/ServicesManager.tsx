'use client';
import React, { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import Modal from './Modal';
import ConfirmModal from './ConfirmModal';

const AVAILABLE_ICONS = [
  { key: 'Code2', label: '💻 Custom Code / Dev' },
  { key: 'LayoutGrid', label: '⬡ ERP Grid' },
  { key: 'Users', label: '👥 CRM / Users' },
  { key: 'Cloud', label: '☁️ Cloud / SaaS' },
  { key: 'ShoppingCart', label: '🛒 E-Commerce' },
  { key: 'Heart', label: '❤️ NGO / Non-Profit' },
  { key: 'Smartphone', label: '📱 Mobile Apps' },
  { key: 'Globe', label: '🌐 Web Platform' },
  { key: 'Shield', label: '🛡️ LTS / Security' },
];

export default function ServicesManager() {
  const { data, addItem, updateItem, deleteItem } = useSiteData();
  const services = data.services || [];

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [itemToDelete, setItemToDelete] = useState<any | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    id: '',
    icon: 'Code2',
    title: '',
    description: '',
    tags: '',
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      id: `svc-${Date.now()}`,
      icon: 'Code2',
      title: '',
      description: '',
      tags: 'Web, Enterprise, Cloud',
    });
    setModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setEditingItem(item);
    setFormData({
      id: item.id,
      icon: item.icon || 'Code2',
      title: item.title,
      description: item.description,
      tags: Array.isArray(item.tags) ? item.tags.join(', ') : item.tags || '',
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const tagArray = formData.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      id: formData.id || `svc-${Date.now()}`,
      icon: formData.icon,
      title: formData.title,
      description: formData.description,
      tags: tagArray,
    };

    if (editingItem) {
      const ok = await updateItem('services', editingItem.id, payload);
      if (ok) showToast('Service updated successfully!');
    } else {
      const ok = await addItem('services', payload);
      if (ok) showToast('New service created successfully!');
    }
    setModalOpen(false);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    const ok = await deleteItem('services', itemToDelete.id);
    if (ok) showToast('Service deleted.');
    setDeleteConfirmOpen(false);
    setItemToDelete(null);
  };

  const filtered = services.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.description.toLowerCase().includes(search.toLowerCase()) ||
      (s.tags && s.tags.some((t: string) => t.toLowerCase().includes(search.toLowerCase())))
  );

  return (
    <div className="crud-container">
      {toast && <div className="admin-toast">{toast}</div>}

      <div className="crud-header">
        <div>
          <h2 className="crud-title">Services Management</h2>
          <p className="crud-subtitle">
            Manage public services, icons, descriptions, and feature tag pills. ({services.length} Total)
          </p>
        </div>
        <button className="btn-primary-admin" onClick={openCreateModal}>
          <span>➕</span> Add New Service
        </button>
      </div>

      <div className="crud-toolbar">
        <div className="search-bar">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search services by title, tags or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="cards-grid">
        {filtered.map((svc: any) => (
          <div key={svc.id} className="crud-card">
            <div className="card-top">
              <div className="icon-pill">
                {AVAILABLE_ICONS.find((i) => i.key === svc.icon)?.label.split(' ')[0] || '💻'}
              </div>
              <div className="card-actions">
                <button
                  className="btn-icon edit"
                  title="Edit Service"
                  onClick={() => openEditModal(svc)}
                >
                  ✏️
                </button>
                <button
                  className="btn-icon delete"
                  title="Delete Service"
                  onClick={() => {
                    setItemToDelete(svc);
                    setDeleteConfirmOpen(true);
                  }}
                >
                  🗑️
                </button>
              </div>
            </div>

            <h3 className="card-title">{svc.title}</h3>
            <p className="card-desc">{svc.description}</p>

            <div className="tag-list">
              {svc.tags?.map((t: string) => (
                <span key={t} className="tag-pill">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No services match your search query.</p>
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit Service' : 'Add New Service'}
      >
        <form onSubmit={handleSave} className="crud-form">
          <div className="form-group">
            <label>Service Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Custom Software Development"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Icon Style *</label>
            <select
              value={formData.icon}
              onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
            >
              {AVAILABLE_ICONS.map((ic) => (
                <option key={ic.key} value={ic.key}>
                  {ic.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              rows={4}
              required
              placeholder="Detailed description of what this service delivers..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Tags (Comma separated)</label>
            <input
              type="text"
              placeholder="e.g. Web, Desktop, API, Scalable"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary-admin">
              {editingItem ? 'Save Changes' : 'Create Service'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteConfirmOpen}
        title="Delete Service"
        message={`Are you sure you want to remove '${itemToDelete?.title}'? This will update the live website immediately.`}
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
          position: relative;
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
          padding: 10px 10px 10px 8px;
          color: white;
          font-size: 0.9rem;
          outline: none;
        }
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.25rem;
        }
        .crud-card {
          background: rgba(13, 20, 36, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          transition: all 0.2s;
        }
        .crud-card:hover {
          border-color: rgba(108, 99, 255, 0.35);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        }
        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .icon-pill {
          font-size: 1.5rem;
          background: rgba(108, 99, 255, 0.12);
          border: 1px solid rgba(108, 99, 255, 0.25);
          width: 44px;
          height: 44px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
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
          transition: all 0.2s;
        }
        .btn-icon.edit:hover {
          background: rgba(0, 212, 255, 0.2);
          border-color: #00d4ff;
        }
        .btn-icon.delete:hover {
          background: rgba(239, 68, 68, 0.2);
          border-color: #ef4444;
        }
        .card-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: white;
        }
        .card-desc {
          font-size: 0.85rem;
          color: #94a3b8;
          line-height: 1.6;
          flex: 1;
        }
        .tag-list {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 0.25rem;
        }
        .tag-pill {
          font-size: 0.72rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 3px 8px;
          border-radius: 6px;
          color: #cbd5e1;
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
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: #6c63ff;
          box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.2);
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
          font-size: 0.875rem;
          cursor: pointer;
        }
        .btn-primary-admin {
          padding: 10px 20px;
          border-radius: 8px;
          background: linear-gradient(135deg, #6c63ff, #00d4ff);
          border: none;
          color: white;
          font-weight: 600;
          font-size: 0.875rem;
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
          font-size: 0.9rem;
          box-shadow: 0 10px 25px rgba(16, 185, 129, 0.4);
          z-index: 99999;
          animation: slideDown 0.2s ease-out;
        }
        .empty-state {
          padding: 3rem;
          text-align: center;
          color: #64748b;
        }
        @keyframes slideDown {
          from { transform: translateY(-20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
