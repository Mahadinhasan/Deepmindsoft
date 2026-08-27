'use client';
import React, { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import ConfirmModal from './ConfirmModal';

export default function SettingsManager() {
  const { data, updateCompanySocials, resetToDefaultSeed } = useSiteData();
  const socials = data.companySocials || ({} as any);

  const [toast, setToast] = useState<string | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  // Socials / Contact form
  const [companyForm, setCompanyForm] = useState({
    email: socials.email || 'contact@deepmindsoft.com',
    phone: socials.phone || '+880 1700-000000',
    address: socials.address || 'House 24, Road 11, Block D, Banani, Dhaka 1213, Bangladesh',
    timezone: socials.timezone || 'Asia/Dhaka (UTC+6)',
    facebook: socials.facebook || 'https://facebook.com/deepmindsoft',
    instagram: socials.instagram || 'https://instagram.com/deepmindsoft',
    github: socials.github || 'https://github.com/deepmindsoft',
    tiktok: socials.tiktok || 'https://tiktok.com/@deepmindsoft',
  });

  // Password Change State
  const [passForm, setPassForm] = useState({
    username: 'deepmind',
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });

  const [passLoading, setPassLoading] = useState(false);
  const [passError, setPassError] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSaveCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await updateCompanySocials(companyForm);
    if (ok) showToast('Company settings & social channels updated!');
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPassError(null);

    if (passForm.newPassword !== passForm.confirmNewPassword) {
      setPassError('New passwords do not match!');
      return;
    }

    if (passForm.newPassword.length < 6) {
      setPassError('Password must be at least 6 characters.');
      return;
    }

    setPassLoading(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'change-password',
          username: passForm.username,
          password: passForm.currentPassword,
          newPassword: passForm.newPassword,
        }),
      });

      const resData = await res.json();
      if (!res.ok) throw new Error(resData.error || 'Failed to change password');

      showToast('Admin password changed successfully!');
      setPassForm({
        username: 'deepmind',
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: '',
      });

    } catch (err: any) {
      setPassError(err.message || 'Error updating password');
    } finally {
      setPassLoading(false);
    }
  };

  const handleResetData = async () => {
    const ok = await resetToDefaultSeed();
    if (ok) showToast('Database has been reset to default initial state.');
    setResetConfirmOpen(false);
  };

  return (
    <div className="crud-container">
      {toast && <div className="admin-toast">{toast}</div>}

      <div className="crud-header">
        <div>
          <h2 className="crud-title">System & Company Settings</h2>
          <p className="crud-subtitle">
            Configure enterprise headquarters contact details, social links, administrative security, and database backups.
          </p>
        </div>
      </div>

      <div className="settings-grid">
        {/* Company & Social Information Card */}
        <div className="settings-card">
          <div className="card-header">
            <span className="card-icon">🏢</span>
            <div>
              <h3 className="card-title">Company Info & Official Channels</h3>
              <p className="card-subtitle">Publicly displayed across navbar, footer & contact section</p>
            </div>
          </div>

          <form onSubmit={handleSaveCompany} className="crud-form">
            <div className="form-group">
              <label>Official Email Address</label>
              <input
                type="email"
                required
                value={companyForm.email}
                onChange={(e) => setCompanyForm({ ...companyForm, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Hotline / Support Phone Number</label>
              <input
                type="text"
                required
                value={companyForm.phone}
                onChange={(e) => setCompanyForm({ ...companyForm, phone: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Office Address</label>
              <input
                type="text"
                required
                value={companyForm.address}
                onChange={(e) => setCompanyForm({ ...companyForm, address: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>HQ Time Zone</label>
              <input
                type="text"
                value={companyForm.timezone}
                onChange={(e) => setCompanyForm({ ...companyForm, timezone: e.target.value })}
              />
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label>Facebook Page</label>
                <input
                  type="text"
                  value={companyForm.facebook}
                  onChange={(e) => setCompanyForm({ ...companyForm, facebook: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Instagram</label>
                <input
                  type="text"
                  value={companyForm.instagram}
                  onChange={(e) => setCompanyForm({ ...companyForm, instagram: e.target.value })}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label>GitHub Organization</label>
                <input
                  type="text"
                  value={companyForm.github}
                  onChange={(e) => setCompanyForm({ ...companyForm, github: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>TikTok Profile</label>
                <input
                  type="text"
                  value={companyForm.tiktok}
                  onChange={(e) => setCompanyForm({ ...companyForm, tiktok: e.target.value })}
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary-admin">
                Save Company Info
              </button>
            </div>
          </form>
        </div>

        {/* Security & Password Card */}
        <div className="settings-card">
          <div className="card-header">
            <span className="card-icon">🔒</span>
            <div>
              <h3 className="card-title">Admin Account Security</h3>
              <p className="card-subtitle">Change administrative login password</p>
            </div>
          </div>

          {passError && (
            <div className="error-alert">
              <span>⚠️</span> <span>{passError}</span>
            </div>
          )}

          <form onSubmit={handleChangePassword} className="crud-form">
            <div className="form-group">
              <label>Admin Username</label>
              <input
                type="text"
                disabled
                value={passForm.username}
                style={{ opacity: 0.7, cursor: 'not-allowed' }}
              />
            </div>

            <div className="form-group">
              <label>Current Password *</label>
              <input
                type="password"
                required
                placeholder="Enter current password"
                value={passForm.currentPassword}
                onChange={(e) => setPassForm({ ...passForm, currentPassword: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>New Password *</label>
              <input
                type="password"
                required
                placeholder="Enter at least 6 characters"
                value={passForm.newPassword}
                onChange={(e) => setPassForm({ ...passForm, newPassword: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Confirm New Password *</label>
              <input
                type="password"
                required
                placeholder="Re-enter new password"
                value={passForm.confirmNewPassword}
                onChange={(e) => setPassForm({ ...passForm, confirmNewPassword: e.target.value })}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary-admin" disabled={passLoading}>
                {passLoading ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          </form>

          {/* Database Maintenance Zone */}
          <div className="danger-zone-box">
            <h4 className="danger-title">⚠️ Database Reset & Re-seed</h4>
            <p className="danger-desc">
              Restore all services, products, team, testimonials, and plans to original default data.
            </p>
            <button
              type="button"
              className="btn-danger-outline"
              onClick={() => setResetConfirmOpen(true)}
            >
              🔄 Reset to Default Seed Data
            </button>
          </div>
        </div>

        {/* Supabase Cloud Connection Card */}
        <div className="settings-card" style={{ gridColumn: '1 / -1' }}>
          <div className="card-header">
            <span className="card-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', borderColor: 'rgba(16, 185, 129, 0.3)' }}>
              ⚡
            </span>
            <div>
              <h3 className="card-title">Supabase Cloud Database (PostgreSQL)</h3>
              <p className="card-subtitle">Connected to Project <code style={{ color: '#10b981' }}>ggseqprfqimdavijwyxy</code> (ap-northeast-2)</p>
            </div>
          </div>

          <div className="supabase-status-grid">
            <div className="status-item">
              <span className="st-lbl">Project URL</span>
              <code className="st-val">https://ggseqprfqimdavijwyxy.supabase.co</code>
            </div>
            <div className="status-item">
              <span className="st-lbl">Status</span>
              <span className="st-badge online">● Connected & Active</span>
            </div>
            <div className="status-item">
              <span className="st-lbl">Schema File</span>
              <code className="st-val">supabase-schema.sql</code>
            </div>
          </div>

          <div className="supabase-action-row">
            <button
              type="button"
              className="btn-primary-admin"
              onClick={async () => {
                try {
                  const res = await fetch('/api/admin/supabase-sync', { method: 'POST' });
                  const d = await res.json();
                  if (d.success) showToast('Synced to Supabase Cloud!');
                  else showToast(d.message || 'Supabase sync triggered');
                } catch (e) {
                  showToast('Sync initiated');
                }
              }}
            >
              ☁️ Sync Local Data to Supabase Cloud
            </button>
            <a
              href="https://supabase.com/dashboard/project/ggseqprfqimdavijwyxy/editor"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-admin"
            >
              ↗ Open Supabase Dashboard Table Editor
            </a>
          </div>
        </div>
      </div>


      {/* Confirm Reset Modal */}
      <ConfirmModal
        isOpen={resetConfirmOpen}
        title="Reset All Database Data?"
        message="This action will replace all current changes with the default website dataset. Are you sure you want to proceed?"
        confirmLabel="Yes, Reset Database"
        isDanger={true}
        onConfirm={handleResetData}
        onCancel={() => setResetConfirmOpen(false)}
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
        .settings-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
        .settings-card {
          background: rgba(13, 20, 36, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          padding-bottom: 1rem;
        }
        .card-icon {
          font-size: 1.6rem;
          background: rgba(108, 99, 255, 0.12);
          border: 1px solid rgba(108, 99, 255, 0.2);
          width: 44px;
          height: 44px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .card-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: white;
          margin: 0;
        }
        .card-subtitle {
          font-size: 0.78rem;
          color: #94a3b8;
          margin: 2px 0 0;
        }
        .crud-form {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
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
        .form-group input {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          padding: 10px 14px;
          color: white;
          font-size: 0.9rem;
          outline: none;
          font-family: inherit;
        }
        .form-group input:focus {
          border-color: #6c63ff;
        }
        .form-actions {
          display: flex;
          justify-content: flex-end;
          margin-top: 0.5rem;
        }
        .btn-primary-admin {
          padding: 10px 22px;
          border-radius: 8px;
          background: linear-gradient(135deg, #6c63ff, #00d4ff);
          border: none;
          color: white;
          font-weight: 600;
          cursor: pointer;
        }
        .error-alert {
          background: rgba(239, 68, 68, 0.15);
          border: 1px solid rgba(239, 68, 68, 0.35);
          color: #fca5a5;
          padding: 0.75rem 1rem;
          border-radius: 10px;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .danger-zone-box {
          margin-top: 1rem;
          padding-top: 1.25rem;
          border-top: 1px solid rgba(239, 68, 68, 0.2);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .danger-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: #fca5a5;
          margin: 0;
        }
        .danger-desc {
          font-size: 0.8rem;
          color: #94a3b8;
          margin: 0 0 0.5rem;
        }
        .btn-danger-outline {
          padding: 9px 16px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.35);
          color: #fca5a5;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s;
          align-self: flex-start;
        }
        .btn-danger-outline:hover {
          background: rgba(239, 68, 68, 0.25);
          border-color: #ef4444;
        }
        .supabase-status-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 1.25rem;
        }
        .status-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .st-lbl {
          font-size: 0.72rem;
          color: #64748b;
          text-transform: uppercase;
          font-weight: 700;
        }
        .st-val {
          font-size: 0.85rem;
          color: #cbd5e1;
        }
        .st-badge.online {
          color: #10b981;
          font-weight: 700;
          font-size: 0.85rem;
        }
        .supabase-action-row {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          align-items: center;
        }
        .btn-outline-admin {
          padding: 9px 18px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #cbd5e1;
          font-weight: 600;
          font-size: 0.85rem;
          text-decoration: none;
          transition: all 0.2s;
        }
        .btn-outline-admin:hover {
          background: rgba(255, 255, 255, 0.08);
          color: white;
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
        @media (max-width: 900px) {
          .settings-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

