'use client';
import React, { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import Modal from './Modal';
import ConfirmModal from './ConfirmModal';

const DEPARTMENTS = [
  'Executive Leadership',
  'Engineering',
  'Mobile Team',
  'Design Studio',
  'DevOps & Cloud',
  'AI & Data',
  'QA & Testing',
];

export default function TeamManager() {
  const { data, addItem, updateItem, deleteItem } = useSiteData();
  const team = data.teamMembers || [];

  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [itemToDelete, setItemToDelete] = useState<any | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    id: 0,
    name: '',
    role: '',
    department: 'Engineering',
    bio: '',
    initials: 'MH',
    email: '',
    linkedin: '#',
    twitter: '#',
    github: '#',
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
      department: 'Engineering',
      bio: '',
      initials: 'MH',
      email: '',
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com',
      github: 'https://github.com',
    });
    setModalOpen(true);
  };

  const openEditModal = (member: any) => {
    setEditingItem(member);
    setFormData({
      id: member.id,
      name: member.name,
      role: member.role,
      department: member.department || 'Engineering',
      bio: member.bio,
      initials: member.initials || 'DM',
      email: member.email || '',
      linkedin: member.linkedin || '#',
      twitter: member.twitter || '#',
      github: member.github || '#',
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    // Auto-generate initials if not specified
    let inits = formData.initials;
    if (!inits && formData.name) {
      inits = formData.name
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
      department: formData.department,
      bio: formData.bio,
      initials: inits,
      email: formData.email,
      linkedin: formData.linkedin,
      twitter: formData.twitter,
      github: formData.github,
    };

    if (editingItem) {
      const ok = await updateItem('teamMembers', editingItem.id, payload);
      if (ok) showToast('Team member profile updated!');
    } else {
      const ok = await addItem('teamMembers', payload);
      if (ok) showToast('New team member added!');
    }
    setModalOpen(false);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    const ok = await deleteItem('teamMembers', itemToDelete.id);
    if (ok) showToast('Team member removed.');
    setDeleteConfirmOpen(false);
    setItemToDelete(null);
  };

  const filtered = team.filter((m: any) => {
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.role.toLowerCase().includes(search.toLowerCase()) ||
      m.bio.toLowerCase().includes(search.toLowerCase()) ||
      (m.department && m.department.toLowerCase().includes(search.toLowerCase()));
    const matchesDept = selectedDept === 'All' || m.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="crud-container">
      {toast && <div className="admin-toast">{toast}</div>}

      <div className="crud-header">
        <div>
          <h2 className="crud-title">Team Leadership & Engineering</h2>
          <p className="crud-subtitle">
            Manage engineers, architects, leadership profiles, and bios. ({team.length} Members)
          </p>
        </div>
        <button className="btn-primary-admin" onClick={openCreateModal}>
          <span>➕</span> Add Member
        </button>
      </div>

      <div className="crud-toolbar">
        <div className="search-bar">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search by name, role, department, bio..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Department Tabs */}
      <div className="dept-tabs">
        {['All', ...DEPARTMENTS].map((dept) => (
          <button
            key={dept}
            className={`dept-tab-btn ${selectedDept === dept ? 'active' : ''}`}
            onClick={() => setSelectedDept(dept)}
          >
            {dept}
          </button>
        ))}
      </div>

      <div className="cards-grid">
        {filtered.map((member: any) => (
          <div key={member.id} className="team-card">
            <div className="card-top">
              <div className="avatar-wrap">{member.initials || 'DM'}</div>
              <div className="card-actions">
                <button
                  className="btn-icon edit"
                  title="Edit Profile"
                  onClick={() => openEditModal(member)}
                >
                  ✏️
                </button>
                <button
                  className="btn-icon delete"
                  title="Delete Profile"
                  onClick={() => {
                    setItemToDelete(member);
                    setDeleteConfirmOpen(true);
                  }}
                >
                  🗑️
                </button>
              </div>
            </div>

            <div>
              <span className="member-dept-badge">{member.department || 'Engineering'}</span>
              <h3 className="card-title">{member.name}</h3>
              <span className="member-role">{member.role}</span>
            </div>

            <p className="card-desc">{member.bio}</p>

            <div className="social-links-row">
              {member.email && (
                <a href={`mailto:${member.email}`} className="social-icon" title={member.email}>
                  ✉️ {member.email}
                </a>
              )}
              {member.linkedin && member.linkedin !== '#' && (
                <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon">
                  🔗 LinkedIn
                </a>
              )}
              {member.github && member.github !== '#' && (
                <a href={member.github} target="_blank" rel="noopener noreferrer" className="social-icon">
                  🐙 GitHub
                </a>
              )}
              {member.twitter && member.twitter !== '#' && (
                <a href={member.twitter} target="_blank" rel="noopener noreferrer" className="social-icon">
                  🐦 X
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <p>No team members match your filter.</p>
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit Member Profile' : 'Add New Team Member'}
      >
        <form onSubmit={handleSave} className="crud-form">
          {/* Live mini preview */}
          <div className="member-preview-box">
            <div className="avatar-wrap large">{formData.initials || 'DM'}</div>
            <div className="preview-meta">
              <span className="p-dept">{formData.department || 'Engineering'}</span>
              <h4 className="p-name">{formData.name || 'Member Name'}</h4>
              <span className="p-role">{formData.role || 'Job Title / Role'}</span>
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Mehedi Hasan"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Initials Badge</label>
              <input
                type="text"
                placeholder="e.g. MH"
                maxLength={4}
                value={formData.initials}
                onChange={(e) => setFormData({ ...formData, initials: e.target.value.toUpperCase() })}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Designation / Role *</label>
              <input
                type="text"
                required
                placeholder="e.g. Founder & Chief Executive Officer"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Department *</label>
              <select
                className="select-input"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Work Email Address</label>
            <input
              type="email"
              placeholder="e.g. mehedi@deepmindsoft.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Bio / Experience Summary *</label>
            <textarea
              rows={3}
              required
              placeholder="Short bio highlighting enterprise experience..."
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            />
          </div>

          <div className="form-row-3">
            <div className="form-group">
              <label>LinkedIn URL</label>
              <input
                type="text"
                placeholder="https://linkedin.com/in/..."
                value={formData.linkedin}
                onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>GitHub URL</label>
              <input
                type="text"
                placeholder="https://github.com/..."
                value={formData.github}
                onChange={(e) => setFormData({ ...formData, github: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Twitter / X URL</label>
              <input
                type="text"
                placeholder="https://twitter.com/..."
                value={formData.twitter}
                onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn-primary-admin">
              {editingItem ? 'Save Changes' : 'Add Team Member'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteConfirmOpen}
        title="Delete Team Member"
        message={`Are you sure you want to remove '${itemToDelete?.name}' from the team?`}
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
        .dept-tabs {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .dept-tab-btn {
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: #94a3b8;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        .dept-tab-btn:hover {
          background: rgba(108, 99, 255, 0.15);
          color: #cbd5e1;
        }
        .dept-tab-btn.active {
          background: linear-gradient(135deg, rgba(108, 99, 255, 0.3), rgba(0, 212, 255, 0.3));
          border-color: #6c63ff;
          color: #00d4ff;
        }
        .member-dept-badge {
          display: inline-block;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #6c63ff;
          margin-bottom: 4px;
        }
        .member-preview-box {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 1rem;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          margin-bottom: 0.5rem;
        }
        .avatar-wrap.large {
          width: 56px;
          height: 56px;
          font-size: 1.25rem;
        }
        .preview-meta {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .p-dept {
          font-size: 0.68rem;
          color: #6c63ff;
          font-weight: 700;
          text-transform: uppercase;
        }
        .p-name {
          font-size: 1.1rem;
          font-weight: 700;
          color: white;
          margin: 0;
        }
        .p-role {
          font-size: 0.8rem;
          color: #00d4ff;
        }
        .select-input {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          padding: 10px 14px;
          color: white;
          font-size: 0.9rem;
          outline: none;
          font-family: inherit;
        }
        .select-input option {
          background: #0a0f1d;
          color: white;
        }
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.25rem;
        }
        .team-card {
          background: rgba(13, 20, 36, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          transition: all 0.2s;
        }
        .team-card:hover {
          border-color: rgba(108, 99, 255, 0.35);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        }
        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .avatar-wrap {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: linear-gradient(135deg, #6c63ff, #00d4ff);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 1.1rem;
          letter-spacing: 0.05em;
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
        }
        .member-role {
          font-size: 0.8rem;
          color: #00d4ff;
          font-weight: 600;
        }
        .card-desc {
          font-size: 0.85rem;
          color: #94a3b8;
          line-height: 1.6;
          flex: 1;
        }
        .social-links-row {
          display: flex;
          gap: 8px;
          margin-top: 0.25rem;
        }
        .social-icon {
          font-size: 0.72rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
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
          grid-template-columns: 2fr 1fr;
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
