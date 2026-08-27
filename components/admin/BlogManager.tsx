'use client';
import React, { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import Modal from './Modal';
import ConfirmModal from './ConfirmModal';

const CATEGORIES = [
  { name: 'ERP', color: '#6C63FF' },
  { name: 'Fintech', color: '#00D4FF' },
  { name: 'Mobile', color: '#10B981' },
  { name: 'Cloud', color: '#F59E0B' },
  { name: 'AI & Data', color: '#8B5CF6' },
  { name: 'Engineering', color: '#EF4444' },
];

export default function BlogManager() {
  const { data, addItem, updateItem, deleteItem } = useSiteData();
  const blogPosts = data.blogPosts || [];

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [itemToDelete, setItemToDelete] = useState<any | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    id: 0,
    title: '',
    excerpt: '',
    author: 'Mehedi Hasan',
    authorRole: 'Lead Solutions Architect',
    date: 'Aug 27, 2026',
    readTime: '6 min read',
    category: 'ERP',
    categoryColor: '#6C63FF',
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
      excerpt: '',
      author: 'Mehedi Hasan',
      authorRole: 'Lead Solutions Architect',
      date: 'Aug 27, 2026',
      readTime: '5 min read',
      category: 'ERP',
      categoryColor: '#6C63FF',
    });
    setModalOpen(true);
  };

  const openEditModal = (post: any) => {
    setEditingItem(post);
    setFormData({
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      author: post.author,
      authorRole: post.authorRole,
      date: post.date,
      readTime: post.readTime,
      category: post.category,
      categoryColor: post.categoryColor || '#6C63FF',
    });
    setModalOpen(true);
  };

  const handleCategoryChange = (catName: string) => {
    const found = CATEGORIES.find((c) => c.name === catName);
    setFormData({
      ...formData,
      category: catName,
      categoryColor: found ? found.color : '#6C63FF',
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      id: editingItem ? editingItem.id : Date.now(),
      title: formData.title,
      excerpt: formData.excerpt,
      author: formData.author,
      authorRole: formData.authorRole,
      date: formData.date,
      readTime: formData.readTime,
      category: formData.category,
      categoryColor: formData.categoryColor,
    };

    if (editingItem) {
      const ok = await updateItem('blogPosts', editingItem.id, payload);
      if (ok) showToast('Article updated successfully!');
    } else {
      const ok = await addItem('blogPosts', payload);
      if (ok) showToast('New article published!');
    }
    setModalOpen(false);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    const ok = await deleteItem('blogPosts', itemToDelete.id);
    if (ok) showToast('Article deleted.');
    setDeleteConfirmOpen(false);
    setItemToDelete(null);
  };

  const filtered = blogPosts.filter(
    (b: any) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()) ||
      b.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="crud-container">
      {toast && <div className="admin-toast">{toast}</div>}

      <div className="crud-header">
        <div>
          <h2 className="crud-title">Blog & Insights Management</h2>
          <p className="crud-subtitle">
            Publish engineering articles, tech guides, and updates. ({blogPosts.length} Articles)
          </p>
        </div>
        <button className="btn-primary-admin" onClick={openCreateModal}>
          <span>➕</span> Write Article
        </button>
      </div>

      <div className="crud-toolbar">
        <div className="search-bar">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search articles by title, author, category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="cards-grid">
        {filtered.map((post: any) => (
          <div key={post.id} className="blog-card">
            <div className="card-top">
              <span
                className="cat-badge"
                style={{
                  color: post.categoryColor || '#6C63FF',
                  borderColor: post.categoryColor || '#6C63FF',
                }}
              >
                {post.category}
              </span>
              <div className="card-actions">
                <button
                  className="btn-icon edit"
                  title="Edit Post"
                  onClick={() => openEditModal(post)}
                >
                  ✏️
                </button>
                <button
                  className="btn-icon delete"
                  title="Delete Post"
                  onClick={() => {
                    setItemToDelete(post);
                    setDeleteConfirmOpen(true);
                  }}
                >
                  🗑️
                </button>
              </div>
            </div>

            <h3 className="card-title">{post.title}</h3>
            <p className="card-excerpt">{post.excerpt}</p>

            <div className="blog-meta">
              <div className="author-info">
                <span className="author-name">{post.author}</span>
                <span className="author-role">{post.authorRole}</span>
              </div>
              <div className="post-timing">
                <span>{post.date}</span> • <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No articles match your search.</p>
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit Article' : 'Write New Article'}
      >
        <form onSubmit={handleSave} className="crud-form">
          <div className="form-group">
            <label>Article Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. How Modern ERP Systems Are Transforming Bangladeshi Businesses"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Category *</label>
              <select
                value={formData.category}
                onChange={(e) => handleCategoryChange(e.target.value)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Read Time</label>
              <input
                type="text"
                placeholder="e.g. 7 min read"
                value={formData.readTime}
                onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Excerpt / Summary *</label>
            <textarea
              rows={3}
              required
              placeholder="Short preview snippet for the blog card..."
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
            />
          </div>

          <div className="form-row-3">
            <div className="form-group">
              <label>Author Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Mehedi Hasan"
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Author Role</label>
              <input
                type="text"
                placeholder="e.g. Lead Solutions Architect"
                value={formData.authorRole}
                onChange={(e) => setFormData({ ...formData, authorRole: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Publish Date</label>
              <input
                type="text"
                placeholder="e.g. Aug 27, 2026"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary-admin">
              {editingItem ? 'Save Changes' : 'Publish Article'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteConfirmOpen}
        title="Delete Article"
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
          gap: 1.25rem;
        }
        .blog-card {
          background: rgba(13, 20, 36, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          transition: all 0.2s;
        }
        .blog-card:hover {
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
          line-height: 1.4;
        }
        .card-excerpt {
          font-size: 0.85rem;
          color: #94a3b8;
          line-height: 1.6;
          flex: 1;
        }
        .blog-meta {
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          padding-top: 0.75rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .author-info {
          display: flex;
          flex-direction: column;
        }
        .author-name {
          font-size: 0.85rem;
          font-weight: 600;
          color: white;
        }
        .author-role {
          font-size: 0.72rem;
          color: #64748b;
        }
        .post-timing {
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
        .form-row-3 {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 0.75rem;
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
