'use client';
import React, { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import Modal from './Modal';
import ConfirmModal from './ConfirmModal';

const CATEGORIES = ['ERP', 'CRM', 'E-commerce', 'SaaS', 'NGO', 'Mobile', 'Fintech', 'Healthcare'];

export default function PortfolioManager() {
  const { data, addItem, updateItem, deleteItem } = useSiteData();
  const portfolio = data.portfolioItems || [];

  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [itemToDelete, setItemToDelete] = useState<any | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    id: 0,
    title: '',
    category: 'ERP',
    description: '',
    tags: '',
    color: '#6C63FF',
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      id: Date.now(),
      title: '',
      category: 'ERP',
      description: '',
      tags: 'React, Node.js, Enterprise',
      color: '#6C63FF',
    });
    setModalOpen(true);
  };

  const openEditModal = (item: any) => {
    setEditingItem(item);
    setFormData({
      id: item.id,
      title: item.title,
      category: item.category,
      description: item.description,
      tags: Array.isArray(item.tags) ? item.tags.join(', ') : item.tags || '',
      color: item.color || '#6C63FF',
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
      id: editingItem ? editingItem.id : Date.now(),
      title: formData.title,
      category: formData.category,
      description: formData.description,
      tags: tagArray,
      color: formData.color,
    };

    if (editingItem) {
      const ok = await updateItem('portfolioItems', editingItem.id, payload);
      if (ok) showToast('Portfolio project updated!');
    } else {
      const ok = await addItem('portfolioItems', payload);
      if (ok) showToast('New portfolio project added!');
    }
    setModalOpen(false);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    const ok = await deleteItem('portfolioItems', itemToDelete.id);
    if (ok) showToast('Project removed.');
    setDeleteConfirmOpen(false);
    setItemToDelete(null);
  };

  const filtered = portfolio.filter((item: any) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCat === 'All' || item.category === selectedCat;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="crud-container">
      {toast && <div className="admin-toast">{toast}</div>}

      <div className="crud-header">
        <div>
          <h2 className="crud-title">Portfolio Projects Management</h2>
          <p className="crud-subtitle">
            Manage showcase case studies, client deliveries, and categories. ({portfolio.length} Projects)
          </p>
        </div>
        <button className="btn-primary-admin" onClick={openCreateModal}>
          <span>➕</span> Add Project
        </button>
      </div>

      <div className="crud-toolbar">
        <div className="search-bar">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="category-filters">
          <button
            className={`filter-btn ${selectedCat === 'All' ? 'active' : ''}`}
            onClick={() => setSelectedCat('All')}
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${selectedCat === cat ? 'active' : ''}`}
              onClick={() => setSelectedCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="cards-grid">
        {filtered.map((item: any) => (
          <div key={item.id} className="portfolio-card">
            <div className="card-top">
              <span className="cat-badge" style={{ borderColor: item.color, color: item.color }}>
                {item.category}
              </span>
              <div className="card-actions">
                <button
                  className="btn-icon edit"
                  title="Edit Project"
                  onClick={() => openEditModal(item)}
                >
                  ✏️
                </button>
                <button
                  className="btn-icon delete"
                  title="Delete Project"
                  onClick={() => {
                    setItemToDelete(item);
                    setDeleteConfirmOpen(true);
                  }}
                >
                  🗑️
                </button>
              </div>
            </div>

            <h3 className="card-title">{item.title}</h3>
            <p className="card-desc">{item.description}</p>

            <div className="tag-list">
              {item.tags?.map((t: string) => (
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
          <p>No projects found matching the criteria.</p>
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit Portfolio Project' : 'Add New Portfolio Project'}
      >
        <form onSubmit={handleSave} className="crud-form">
          <div className="form-group">
            <label>Project Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. CarePoint Healthcare ERP"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Category *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Brand Accent Color</label>
              <div className="color-picker-wrap">
                <input
                  type="color"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                />
                <input
                  type="text"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              rows={3}
              required
              placeholder="Short overview of project purpose and impact..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Tech Tags (Comma separated)</label>
            <input
              type="text"
              placeholder="e.g. Healthcare, ERP, React, Node.js"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary-admin">
              {editingItem ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteConfirmOpen}
        title="Delete Project"
        message={`Are you sure you want to delete '${itemToDelete?.title}'?`}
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
          flex-direction: column;
          gap: 0.85rem;
        }
        .search-bar {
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
        .category-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .filter-btn {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #94a3b8;
          padding: 5px 12px;
          border-radius: 999px;
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .filter-btn:hover,
        .filter-btn.active {
          background: rgba(108, 99, 255, 0.2);
          border-color: #6c63ff;
          color: white;
        }
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.25rem;
        }
        .portfolio-card {
          background: rgba(13, 20, 36, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          transition: all 0.2s;
        }
        .portfolio-card:hover {
          border-color: rgba(108, 99, 255, 0.35);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        }
        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .cat-badge {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 3px 10px;
          border: 1px solid;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.03);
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
