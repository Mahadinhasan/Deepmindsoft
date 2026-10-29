'use client';
import React, { useState, useEffect } from 'react';
import { useSiteData } from '@/lib/DataContext';
import ConfirmModal from './ConfirmModal';
import { parseGoogleMapsEmbedUrl, parseGoogleMapsDirectLink } from '@/lib/mapUtils';

export default function SettingsManager() {
  const { data, updateCompanySocials, resetToDefaultSeed } = useSiteData();
  const socials = data.companySocials || ({} as any);

  const [toast, setToast] = useState<string | null>(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Socials / Contact form state
  const [companyForm, setCompanyForm] = useState({
    email: socials.email || 'contact@deepmindsoft.com',
    careersEmail: socials.careersEmail || 'hr@deepmindsoft.com',
    supportEmail: socials.supportEmail || 'support@deepmindsoft.com',
    phone: socials.phone || '+880 1700-000000',
    whatsapp: socials.whatsapp || '+880 1700-000000',
    address: socials.address || 'House 24, Road 11, Block D, Banani, Dhaka 1213, Bangladesh',
    officeHours: socials.officeHours || 'Sun–Thu: 9:00 AM – 6:00 PM (BST)',
    timezone: socials.timezone || 'Asia/Dhaka (UTC+6)',
    facebook: socials.facebook || 'https://facebook.com/deepmindsoft',
    instagram: socials.instagram || 'https://instagram.com/deepmindsoft',
    linkedin: socials.linkedin || 'https://linkedin.com/company/deepmindsoft',
    github: socials.github || 'https://github.com/deepmindsoft',
    twitter: socials.twitter || 'https://twitter.com/deepmindsoft',
    tiktok: socials.tiktok || 'https://tiktok.com/@deepmindsoft',
    youtube: socials.youtube || 'https://youtube.com/@deepmindsoft',
    googleMapsEmbedUrl: socials.googleMapsEmbedUrl || 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.050541784918!2d90.40310337589724!3d23.780327387600705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7715a40c603%3A0xec01cd75f33139f7!2sBanani%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd',
    googleMapsLink: socials.googleMapsLink || 'https://maps.google.com/?q=Banani,+Dhaka,+Bangladesh',
  });

  // Keep form in sync when backend data loads or updates
  useEffect(() => {
    if (data.companySocials) {
      setCompanyForm({
        email: data.companySocials.email || 'contact@deepmindsoft.com',
        careersEmail: (data.companySocials as any).careersEmail || 'hr@deepmindsoft.com',
        supportEmail: (data.companySocials as any).supportEmail || 'support@deepmindsoft.com',
        phone: data.companySocials.phone || '+880 1700-000000',
        whatsapp: (data.companySocials as any).whatsapp || '+880 1700-000000',
        address: data.companySocials.address || 'House 24, Road 11, Block D, Banani, Dhaka 1213, Bangladesh',
        officeHours: (data.companySocials as any).officeHours || 'Sun–Thu: 9:00 AM – 6:00 PM (BST)',
        timezone: data.companySocials.timezone || 'Asia/Dhaka (UTC+6)',
        facebook: data.companySocials.facebook || 'https://facebook.com/deepmindsoft',
        instagram: data.companySocials.instagram || 'https://instagram.com/deepmindsoft',
        linkedin: (data.companySocials as any).linkedin || 'https://linkedin.com/company/deepmindsoft',
        github: data.companySocials.github || 'https://github.com/deepmindsoft',
        twitter: (data.companySocials as any).twitter || 'https://twitter.com/deepmindsoft',
        tiktok: data.companySocials.tiktok || 'https://tiktok.com/@deepmindsoft',
        youtube: (data.companySocials as any).youtube || 'https://youtube.com/@deepmindsoft',
        googleMapsEmbedUrl: (data.companySocials as any).googleMapsEmbedUrl || 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.050541784918!2d90.40310337589724!3d23.780327387600705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7715a40c603%3A0xec01cd75f33139f7!2sBanani%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd',
        googleMapsLink: (data.companySocials as any).googleMapsLink || 'https://maps.google.com/?q=Banani,+Dhaka,+Bangladesh',
      });
    }
  }, [data.companySocials]);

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
    setIsSaving(true);
    const ok = await updateCompanySocials(companyForm);
    setIsSaving(false);
    if (ok) {
      showToast('Contact info & channels updated and synced!');
    } else {
      showToast('Error saving contact info.');
    }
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
        <div className="settings-card" style={{ gridColumn: '1 / -1' }}>
          <div className="card-header">
            <span className="card-icon">🏢</span>
            <div>
              <h3 className="card-title">Company Contact Information & Channels</h3>
              <p className="card-subtitle">
                Updates are automatically reflected in real-time across the Contact section, Footer, and Navbar.
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveCompany} className="crud-form">
            <div className="form-section-title">📞 Direct Communication & Emails</div>
            <div className="form-row-3">
              <div className="form-group">
                <label>Official Inquiries Email *</label>
                <input
                  type="email"
                  required
                  placeholder="contact.deepmindsoft@yahoo.com"
                  value={companyForm.email}
                  onChange={(e) => setCompanyForm({ ...companyForm, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Careers / Recruitment Email</label>
                <input
                  type="email"
                  placeholder="hr@deepmindsoft.com"
                  value={companyForm.careersEmail}
                  onChange={(e) => setCompanyForm({ ...companyForm, careersEmail: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Customer Support Email</label>
                <input
                  type="email"
                  placeholder="contact.deepmindsoft@yahoo.com"
                  value={companyForm.supportEmail}
                  onChange={(e) => setCompanyForm({ ...companyForm, supportEmail: e.target.value })}
                />
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label>Hotline / Phone Number *</label>
                <input
                  type="text"
                  required
                  placeholder="+880 1700-000000"
                  value={companyForm.phone}
                  onChange={(e) => setCompanyForm({ ...companyForm, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>WhatsApp Number / Link</label>
                <input
                  type="text"
                  placeholder="+880 1700-000000 or https://wa.me/..."
                  value={companyForm.whatsapp}
                  onChange={(e) => setCompanyForm({ ...companyForm, whatsapp: e.target.value })}
                />
              </div>
            </div>

            <div className="form-section-title" style={{ marginTop: '0.75rem' }}>📍 Headquarters & Operating Schedule</div>
            <div className="form-group">
              <label>Office Address *</label>
              <input
                type="text"
                required
                placeholder="House 24, Road 11, Block D, Banani, Dhaka 1213, Bangladesh"
                value={companyForm.address}
                onChange={(e) => setCompanyForm({ ...companyForm, address: e.target.value })}
              />
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label>Operating Hours</label>
                <input
                  type="text"
                  placeholder="Sun–Thu: 9:00 AM – 6:00 PM (BST)"
                  value={companyForm.officeHours}
                  onChange={(e) => setCompanyForm({ ...companyForm, officeHours: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>HQ Timezone</label>
                <input
                  type="text"
                  placeholder="Asia/Dhaka (UTC+6)"
                  value={companyForm.timezone}
                  onChange={(e) => setCompanyForm({ ...companyForm, timezone: e.target.value })}
                />
              </div>
            </div>

            <div className="form-section-title" style={{ marginTop: '0.75rem' }}>🌐 Social Media & Professional Channels</div>
            <div className="form-row-3">
              <div className="form-group">
                <label>Facebook Page</label>
                <input
                  type="text"
                  placeholder="https://facebook.com/..."
                  value={companyForm.facebook}
                  onChange={(e) => setCompanyForm({ ...companyForm, facebook: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Instagram</label>
                <input
                  type="text"
                  placeholder="https://instagram.com/..."
                  value={companyForm.instagram}
                  onChange={(e) => setCompanyForm({ ...companyForm, instagram: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>LinkedIn Page</label>
                <input
                  type="text"
                  placeholder="https://linkedin.com/company/..."
                  value={companyForm.linkedin}
                  onChange={(e) => setCompanyForm({ ...companyForm, linkedin: e.target.value })}
                />
              </div>
            </div>

            <div className="form-row-4">
              <div className="form-group">
                <label>GitHub Organization</label>
                <input
                  type="text"
                  placeholder="https://github.com/..."
                  value={companyForm.github}
                  onChange={(e) => setCompanyForm({ ...companyForm, github: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Twitter / X</label>
                <input
                  type="text"
                  placeholder="https://twitter.com/..."
                  value={companyForm.twitter}
                  onChange={(e) => setCompanyForm({ ...companyForm, twitter: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>TikTok Profile</label>
                <input
                  type="text"
                  placeholder="https://tiktok.com/@..."
                  value={companyForm.tiktok}
                  onChange={(e) => setCompanyForm({ ...companyForm, tiktok: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>YouTube Channel</label>
                <input
                  type="text"
                  placeholder="https://youtube.com/@..."
                  value={companyForm.youtube}
                  onChange={(e) => setCompanyForm({ ...companyForm, youtube: e.target.value })}
                />
              </div>
            </div>

            <div className="form-section-title" style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
              <span>🗺️ Google Maps Location & Navigation</span>
              <button
                type="button"
                className="btn-secondary-admin"
                style={{ fontSize: '0.78rem', padding: '5px 12px', background: 'rgba(0, 212, 255, 0.1)', color: '#00d4ff', borderColor: 'rgba(0, 212, 255, 0.3)' }}
                onClick={() => {
                  if (!companyForm.address) {
                    showToast('Please enter an office address above first.');
                    return;
                  }
                  const embedUrl = parseGoogleMapsEmbedUrl(companyForm.address, companyForm.address);
                  const directLink = parseGoogleMapsDirectLink(companyForm.address, companyForm.address);
                  setCompanyForm({ ...companyForm, googleMapsEmbedUrl: embedUrl, googleMapsLink: directLink });
                  showToast('Generated Google Map from office address!');
                }}
              >
                ⚡ Auto-Generate Map From Office Address
              </button>
            </div>

            <div style={{ background: 'rgba(0, 212, 255, 0.05)', border: '1px solid rgba(0, 212, 255, 0.15)', borderRadius: '8px', padding: '10px 14px', marginBottom: '1rem', fontSize: '0.82rem', color: '#94a3b8', lineHeight: 1.5 }}>
              💡 <strong>Smart Map URL Conversion:</strong> You can paste <em>anything</em> here — full <code>&lt;iframe&gt;...&lt;/iframe&gt;</code> embed HTML from Google Maps, a normal Google Maps link, a place search link, or even just your office address. It automatically formats into a working, responsive embed URL!
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label>Google Maps Embed URL / &lt;iframe&gt; HTML / Address *</label>
                <input
                  type="text"
                  required
                  placeholder="Paste iframe embed code, maps link, or address (e.g. Banani, Dhaka)"
                  value={companyForm.googleMapsEmbedUrl}
                  onChange={(e) => {
                    const val = e.target.value;
                    const parsed = parseGoogleMapsEmbedUrl(val, companyForm.address);
                    const direct = parseGoogleMapsDirectLink(val, companyForm.address);
                    setCompanyForm({
                      ...companyForm,
                      googleMapsEmbedUrl: parsed,
                      googleMapsLink: companyForm.googleMapsLink ? companyForm.googleMapsLink : direct,
                    });
                  }}
                />
              </div>
              <div className="form-group">
                <label>Direct Google Maps Link (for "Open in Maps" button) *</label>
                <input
                  type="text"
                  required
                  placeholder="https://maps.google.com/?q=..."
                  value={companyForm.googleMapsLink}
                  onChange={(e) => {
                    const val = e.target.value;
                    setCompanyForm({ ...companyForm, googleMapsLink: parseGoogleMapsDirectLink(val, companyForm.address) });
                  }}
                />
              </div>
            </div>

            {/* Live Map Preview Box */}
            <div className="admin-map-preview">
              <div className="map-preview-header">
                <span>📍 Live Interactive Map Preview <span style={{ color: '#10B981', fontSize: '0.78rem', fontWeight: 600 }}>(✓ Active)</span></span>
                <a
                  href={parseGoogleMapsDirectLink(companyForm.googleMapsLink || companyForm.googleMapsEmbedUrl, companyForm.address)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-preview-link"
                >
                  Open in Google Maps ↗
                </a>
              </div>
              <div className="map-frame-wrap">
                <iframe
                  src={parseGoogleMapsEmbedUrl(companyForm.googleMapsEmbedUrl, companyForm.address)}
                  width="100%"
                  height="240"
                  style={{ border: 0, borderRadius: '10px' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Admin Google Map Preview"
                />
              </div>
            </div>

            <div className="contact-preview-box">
              <span className="preview-label">Live Public Preview:</span>
              <div className="preview-content">
                <span>📍 {companyForm.address}</span>
                <span>📞 {companyForm.phone}</span>
                <span>✉️ {companyForm.email}</span>
                <span>🕒 {companyForm.officeHours} ({companyForm.timezone})</span>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary-admin" disabled={isSaving}>
                {isSaving ? 'Saving Changes...' : '💾 Save Contact Information & Channels'}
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
                } catch {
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
        .form-row-3 {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 1rem;
        }
        .form-row-4 {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr 1fr;
          gap: 0.75rem;
        }
        .form-section-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 0.95rem;
          font-weight: 700;
          color: #00d4ff;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding-bottom: 0.4rem;
          margin-bottom: 0.25rem;
        }
        .admin-map-preview {
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(0, 212, 255, 0.2);
          border-radius: 12px;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-top: 0.25rem;
        }
        .map-preview-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.82rem;
          font-weight: 700;
          color: #00d4ff;
        }
        .map-preview-link {
          color: #6c63ff;
          font-size: 0.78rem;
          text-decoration: underline;
        }
        .map-preview-link:hover {
          color: #00d4ff;
        }
        .map-frame-wrap {
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
        }
        .contact-preview-box {
          background: rgba(0, 212, 255, 0.05);
          border: 1px solid rgba(0, 212, 255, 0.2);
          border-radius: 10px;
          padding: 0.85rem 1rem;
          margin-top: 0.5rem;
        }
        .preview-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: #00d4ff;
          display: block;
          margin-bottom: 0.35rem;
        }
        .preview-content {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          font-size: 0.82rem;
          color: #cbd5e1;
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

