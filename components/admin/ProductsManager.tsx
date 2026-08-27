'use client';
import React, { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import Modal from './Modal';
import ConfirmModal from './ConfirmModal';

export default function ProductsManager() {
  const { data, addItem, updateItem, deleteItem } = useSiteData();
  const products = data.products || [];

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [itemToDelete, setItemToDelete] = useState<any | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    tagline: '',
    description: '',
    accent: '#8B5CF6',
    color: 'from-violet-500 to-purple-700',
    features: '',
    stats: [
      { label: 'Users', value: '10,000+' },
      { label: 'Uptime', value: '99.9%' },
      { label: 'Rating', value: '4.9 ⭐' },
    ],
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      id: `prod-${Date.now()}`,
      name: '',
      tagline: '',
      description: '',
      accent: '#8B5CF6',
      color: 'from-violet-500 to-purple-700',
      features: 'Multi-currency (BDT/USD), Real-time dashboard, Role-based access',
      stats: [
        { label: 'Users', value: '5,000+' },
        { label: 'Modules', value: '15+' },
        { label: 'Uptime', value: '99.9%' },
      ],
    });
    setModalOpen(true);
  };

  const openEditModal = (prod: any) => {
    setEditingItem(prod);
    setFormData({
      id: prod.id,
      name: prod.name,
      tagline: prod.tagline,
      description: prod.description,
      accent: prod.accent || '#8B5CF6',
      color: prod.color || 'from-violet-500 to-purple-700',
      features: Array.isArray(prod.features) ? prod.features.join(', ') : prod.features || '',
      stats: prod.stats && prod.stats.length > 0 ? prod.stats : [
        { label: 'Metric 1', value: '100+' },
        { label: 'Metric 2', value: '99%' },
        { label: 'Metric 3', value: '4.9' },
      ],
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const featArray = formData.features
      .split(',')
      .map((f) => f.trim())
      .filter(Boolean);

    const payload = {
      id: formData.id || `prod-${Date.now()}`,
      name: formData.name,
      tagline: formData.tagline,
      description: formData.description,
      accent: formData.accent,
      color: formData.color,
      features: featArray,
      stats: formData.stats,
    };

    if (editingItem) {
      const ok = await updateItem('products', editingItem.id, payload);
      if (ok) showToast('Product updated successfully!');
    } else {
      const ok = await addItem('products', payload);
      if (ok) showToast('New product added!');
    }
    setModalOpen(false);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    const ok = await deleteItem('products', itemToDelete.id);
    if (ok) showToast('Product deleted.');
    setDeleteConfirmOpen(false);
    setItemToDelete(null);
  };

  const handleStatChange = (index: number, field: 'label' | 'value', val: string) => {
    const updated = [...formData.stats];
    updated[index] = { ...updated[index], [field]: val };
    setFormData({ ...formData, stats: updated });
  };

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.tagline.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="crud-container">
      {toast && <div className="admin-toast">{toast}</div>}

      <div className="crud-header">
        <div>
          <h2 className="crud-title">Products Suite Management</h2>
          <p className="crud-subtitle">
            Manage flagship software platforms, stats counters, features, and color gradients. ({products.length} Total)
          </p>
        </div>
        <button className="btn-primary-admin" onClick={openCreateModal}>
          <span>➕</span> Add New Product
        </button>
      </div>

      <div className="crud-toolbar">
        <div className="search-bar">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search products by name, tagline, features..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="cards-grid">
        {filtered.map((prod: any) => (
          <div key={prod.id} className="product-card">
            <div className="card-top">
              <div
                className="product-color-indicator"
                style={{ background: prod.accent || '#8B5CF6' }}
              />
              <div className="card-actions">
                <button
                  className="btn-icon edit"
                  title="Edit Product"
                  onClick={() => openEditModal(prod)}
                >
                  ✏️
                </button>
                <button
                  className="btn-icon delete"
                  title="Delete Product"
                  onClick={() => {
                    setItemToDelete(prod);
                    setDeleteConfirmOpen(true);
                  }}
                >
                  🗑️
                </button>
              </div>
            </div>

            <h3 className="card-title">{prod.name}</h3>
            <p className="card-tagline">{prod.tagline}</p>
            <p className="card-desc">{prod.description}</p>

            {/* Product Stats Grid */}
            <div className="stats-row">
              {prod.stats?.map((st: any, i: number) => (
                <div key={i} className="stat-box">
                  <span className="stat-val" style={{ color: prod.accent }}>
                    {st.value}
                  </span>
                  <span className="stat-lbl">{st.label}</span>
                </div>
              ))}
            </div>

            <div className="feature-list">
              {prod.features?.map((f: string, idx: number) => (
                <div key={idx} className="feature-item">
                  <span>✓</span> {f}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No products match your search query.</p>
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit Product' : 'Add New Product'}
        maxWidth="700px"
      >
        <form onSubmit={handleSave} className="crud-form">
          <div className="form-row-2">
            <div className="form-group">
              <label>Product Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Deepmind ERP"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Accent Color (#HEX) *</label>
              <div className="color-picker-wrap">
                <input
                  type="color"
                  value={formData.accent}
                  onChange={(e) => setFormData({ ...formData, accent: e.target.value })}
                />
                <input
                  type="text"
                  value={formData.accent}
                  onChange={(e) => setFormData({ ...formData, accent: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>Tagline *</label>
            <input
              type="text"
              required
              placeholder="e.g. Enterprise Resource Planning, Reimagined"
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              rows={3}
              required
              placeholder="Detailed description of the software product..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Key Metrics / Stats (Up to 3)</label>
            <div className="stats-edit-grid">
              {formData.stats.map((st, i) => (
                <div key={i} className="stat-input-pair">
                  <input
                    type="text"
                    placeholder="Label (e.g. Companies)"
                    value={st.label}
                    onChange={(e) => handleStatChange(i, 'label', e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Value (e.g. 140+)"
                    value={st.value}
                    onChange={(e) => handleStatChange(i, 'value', e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Key Features (Comma separated)</label>
            <textarea
              rows={3}
              placeholder="e.g. Multi-currency (BDT/USD), bKash/Nagad/Bank integration, Real-time dashboard, Role-based access control"
              value={formData.features}
              onChange={(e) => setFormData({ ...formData, features: e.target.value })}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary-admin">
              {editingItem ? 'Save Changes' : 'Create Product'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteConfirmOpen}
        title="Delete Product"
        message={`Are you sure you want to remove '${itemToDelete?.name}'?`}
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
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 1.5rem;
        }
        .product-card {
          background: rgba(13, 20, 36, 0.75);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          transition: all 0.2s;
        }
        .product-card:hover {
          border-color: rgba(0, 212, 255, 0.35);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        }
        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .product-color-indicator {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          box-shadow: 0 0 12px currentColor;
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
        .card-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: white;
        }
        .card-tagline {
          font-size: 0.85rem;
          color: #00d4ff;
          font-weight: 600;
        }
        .card-desc {
          font-size: 0.85rem;
          color: #94a3b8;
          line-height: 1.6;
        }
        .stats-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 6px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 10px;
          padding: 8px;
          text-align: center;
        }
        .stat-val {
          display: block;
          font-size: 0.95rem;
          font-weight: 700;
        }
        .stat-lbl {
          font-size: 0.68rem;
          color: #64748b;
        }
        .feature-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin-top: 0.25rem;
        }
        .feature-item {
          font-size: 0.8rem;
          color: #cbd5e1;
          display: flex;
          gap: 6px;
          align-items: center;
        }
        .feature-item span {
          color: #10b981;
          font-weight: bold;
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
        .color-picker-wrap {
          display: flex;
          gap: 8px;
          align-items: center;
        }
        .color-picker-wrap input[type="color"] {
          width: 44px;
          height: 40px;
          padding: 2px;
          border-radius: 8px;
          cursor: pointer;
        }
        .stats-edit-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }
        .stat-input-pair {
          display: flex;
          flex-direction: column;
          gap: 4px;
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
