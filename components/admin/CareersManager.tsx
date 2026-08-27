'use client';
import React, { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import Modal from './Modal';
import ConfirmModal from './ConfirmModal';

const DEPARTMENTS = ['Engineering', 'Mobile Team', 'Infrastructure', 'Design Studio', 'AI & Data', 'Growth & Sales', 'QA & Testing'];
const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Remote', 'Internship'];

export default function CareersManager() {
  const { data, addItem, updateItem, deleteItem } = useSiteData();
  const jobs = data.jobListings || [];

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [itemToDelete, setItemToDelete] = useState<any | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    id: 0,
    title: '',
    department: 'Engineering',
    location: 'Dhaka, Bangladesh (Hybrid/Remote)',
    type: 'Full-time',
    experience: '3+ years',
    skills: '',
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
      department: 'Engineering',
      location: 'Dhaka, Bangladesh (Hybrid/Remote)',
      type: 'Full-time',
      experience: '3+ years',
      skills: 'Next.js, TypeScript, PostgreSQL, Node.js',
    });
    setModalOpen(true);
  };

  const openEditModal = (job: any) => {
    setEditingItem(job);
    setFormData({
      id: job.id,
      title: job.title,
      department: job.department,
      location: job.location,
      type: job.type,
      experience: job.experience,
      skills: Array.isArray(job.skills) ? job.skills.join(', ') : job.skills || '',
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const skillArray = formData.skills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      id: editingItem ? editingItem.id : Date.now(),
      title: formData.title,
      department: formData.department,
      location: formData.location,
      type: formData.type,
      experience: formData.experience,
      skills: skillArray,
    };

    if (editingItem) {
      const ok = await updateItem('jobListings', editingItem.id, payload);
      if (ok) showToast('Job vacancy updated!');
    } else {
      const ok = await addItem('jobListings', payload);
      if (ok) showToast('New job opening posted!');
    }
    setModalOpen(false);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    const ok = await deleteItem('jobListings', itemToDelete.id);
    if (ok) showToast('Job vacancy removed.');
    setDeleteConfirmOpen(false);
    setItemToDelete(null);
  };

  const filtered = jobs.filter(
    (j: any) =>
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.department.toLowerCase().includes(search.toLowerCase()) ||
      j.location.toLowerCase().includes(search.toLowerCase()) ||
      (j.skills && j.skills.some((s: string) => s.toLowerCase().includes(search.toLowerCase())))
  );

  return (
    <div className="crud-container">
      {toast && <div className="admin-toast">{toast}</div>}

      <div className="crud-header">
        <div>
          <h2 className="crud-title">Careers & Job Openings</h2>
          <p className="crud-subtitle">
            Post and manage job opportunities, department requirements, and skill prerequisites. ({jobs.length} Openings)
          </p>
        </div>
        <button className="btn-primary-admin" onClick={openCreateModal}>
          <span>➕</span> Post New Job
        </button>
      </div>

      <div className="crud-toolbar">
        <div className="search-bar">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search jobs by title, department, skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="cards-grid">
        {filtered.map((job: any) => (
          <div key={job.id} className="job-card">
            <div className="card-top">
              <span className="dept-badge">{job.department}</span>
              <div className="card-actions">
                <button
                  className="btn-icon edit"
                  title="Edit Job"
                  onClick={() => openEditModal(job)}
                >
                  ✏️
                </button>
                <button
                  className="btn-icon delete"
                  title="Delete Job"
                  onClick={() => {
                    setItemToDelete(job);
                    setDeleteConfirmOpen(true);
                  }}
                >
                  🗑️
                </button>
              </div>
            </div>

            <h3 className="card-title">{job.title}</h3>

            <div className="job-meta-row">
              <span className="meta-pill">📍 {job.location}</span>
              <span className="meta-pill">⏱️ {job.type}</span>
              <span className="meta-pill">🎯 {job.experience}</span>
            </div>

            <div className="skill-tags">
              {job.skills?.map((s: string) => (
                <span key={s} className="skill-pill">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No job listings match your query.</p>
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit Job Opening' : 'Post New Job Opening'}
      >
        <form onSubmit={handleSave} className="crud-form">
          <div className="form-group">
            <label>Job Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Senior Full-Stack Engineer (Next.js / Node.js)"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Department *</label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Job Type *</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                {JOB_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Location *</label>
              <input
                type="text"
                required
                placeholder="e.g. Dhaka, Bangladesh (Hybrid/Remote)"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Experience Requirement *</label>
              <input
                type="text"
                required
                placeholder="e.g. 3+ years"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Required Skills (Comma separated)</label>
            <input
              type="text"
              placeholder="e.g. Next.js, TypeScript, PostgreSQL, Node.js, REST APIs"
              value={formData.skills}
              onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary-admin">
              {editingItem ? 'Save Changes' : 'Post Job'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteConfirmOpen}
        title="Delete Job Vacancy"
        message={`Are you sure you want to remove '${itemToDelete?.title}'?`}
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
        .job-card {
          background: rgba(13, 20, 36, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          transition: all 0.2s;
        }
        .job-card:hover {
          border-color: rgba(108, 99, 255, 0.35);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        }
        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .dept-badge {
          font-size: 0.75rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 6px;
          background: rgba(0, 212, 255, 0.1);
          border: 1px solid rgba(0, 212, 255, 0.3);
          color: #00d4ff;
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
          font-size: 1.15rem;
          font-weight: 700;
          color: white;
          line-height: 1.35;
        }
        .job-meta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .meta-pill {
          font-size: 0.75rem;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 3px 8px;
          border-radius: 6px;
          color: #cbd5e1;
        }
        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 0.25rem;
        }
        .skill-pill {
          font-size: 0.72rem;
          background: rgba(108, 99, 255, 0.08);
          border: 1px solid rgba(108, 99, 255, 0.2);
          padding: 3px 8px;
          border-radius: 6px;
          color: #a5b4fc;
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
        .form-group select {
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
