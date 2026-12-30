'use client';
import { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import { apiUrl } from '@/lib/api';
import { parseGoogleMapsEmbedUrl, parseGoogleMapsDirectLink } from '@/lib/mapUtils';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import SpringElasticPhysics3D from '@/components/physics/SpringElasticPhysics3D';

export default function ContactSection() {
  const { data, refreshData } = useSiteData();
  const companySocials = data.companySocials || {
    facebook: 'https://facebook.com/deepmindsoft',
    instagram: 'https://instagram.com/deepmindsoft',
    github: 'https://github.com/deepmindsoft',
    tiktok: 'https://tiktok.com/@deepmindsoft',
    email: 'contact.deepmindsoft@yahoo.com',
    phone: '+8801889329301',
    address: 'Avenue 5,Road 7,House 465,GF,Mirpur DOHS, Dhaka, Bangladesh',
    timezone: 'Asia/Dhaka (UTC+6)',
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'Custom Software',
    budget: '৳1 Lakh - ৳3 Lakh (BDT)',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmitError(null);
    try {
      const res = await fetch(apiUrl('/api/contact'), {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(resData.detail || resData.error || 'Could not submit inquiry. Please try again.');
      }
      await refreshData();
      setSubmitted(true);
    } catch (err: any) {
      console.error('Inquiry submission error:', err);
      setSubmitError(err?.message || 'Backend API is currently unavailable. Please try again later.');
    } finally {
      setLoading(false);
    }
  };


  const socials = [
    companySocials.facebook ? { name: 'Facebook', url: companySocials.facebook, label: 'fb/deepmindsoft', icon: '🌐' } : null,
    companySocials.instagram ? { name: 'Instagram', url: companySocials.instagram, label: '@deepmindsoft', icon: '📸' } : null,
    (companySocials as any).linkedin ? { name: 'LinkedIn', url: (companySocials as any).linkedin, label: 'deepmind-soft', icon: '💼' } : null,
    companySocials.github ? { name: 'GitHub', url: companySocials.github, label: 'github/deepmindsoft', icon: '💻' } : null,
    (companySocials as any).twitter ? { name: 'X / Twitter', url: (companySocials as any).twitter, label: '@deepmindsoft', icon: '🐦' } : null,
    companySocials.tiktok ? { name: 'TikTok', url: companySocials.tiktok, label: '@deepmindsoft', icon: '🎵' } : null,
    (companySocials as any).youtube ? { name: 'YouTube', url: (companySocials as any).youtube, label: '@deepmindsoft', icon: '▶️' } : null,
    (companySocials as any).whatsapp ? { name: 'WhatsApp', url: (companySocials as any).whatsapp.startsWith('http') ? (companySocials as any).whatsapp : `https://wa.me/${(companySocials as any).whatsapp.replace(/[^0-9]/g, '')}`, label: (companySocials as any).whatsapp, icon: '💬' } : null,
    companySocials.email ? { name: 'Email', url: `mailto:${companySocials.email}`, label: companySocials.email, icon: '✉️' } : null,
  ].filter(Boolean) as Array<{ name: string; url: string; label: string; icon: string }>;

  return (
    <section id="contact" className="section-padding contact-3d-section" style={{ background: 'var(--color-bg)', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Spring & Elastic Physics */}
      <SpringElasticPhysics3D opacity={0.65} />

      {/* 3D background shapes */}
      <div className="contact__3d-orb contact__3d-orb-1" />
      <div className="contact__3d-orb contact__3d-orb-2" />
      <div className="contact__3d-ring" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-badge" style={{ display: 'inline-flex' }}>Connect With Us</div>
            <h2 className="section-title">
              Let's Build Something <span className="gradient-text">Great Together</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Get in touch with deepmind soft engineers in Dhaka, Bangladesh. We respond to all project inquiries within 24 business hours.
            </p>
          </div>
        </ScrollReveal3D>

        <div className="contact__layout">
          {/* Left: Contact Info & Map */}
          <ScrollReveal3D direction="left" delay={0.15}>
            <div className="contact__info">
              <div className="contact__cards">
                <div className="contact-card glass-card contact-card--3d">
                  <span className="contact-card__icon">📍</span>
                  <div>
                    <h4 className="contact-card__title">Headquarters Office</h4>
                    <p className="contact-card__text">
                      {companySocials.address || 'House 24, Road 11, Block D, Banani, Dhaka 1213, Bangladesh'}
                    </p>
                    <span className="contact-card__badge">Time Zone: {companySocials.timezone || 'UTC +6 (BST)'}</span>
                  </div>
                </div>

              <div className="contact-card glass-card">
                <span className="contact-card__icon">✉️</span>
                <div>
                  <h4 className="contact-card__title">Direct Emails</h4>
                  <p className="contact-card__text">
                    <strong>Inquiries:</strong> <a href={`mailto:${companySocials.email}`} style={{ color: 'var(--color-secondary)', fontWeight: 600 }}>{companySocials.email}</a><br />
                    <strong>Careers:</strong> <a href={`mailto:${(companySocials as any).careersEmail || 'hr@deepmindsoft.com'}`} style={{ color: 'var(--color-text-secondary)' }}>{(companySocials as any).careersEmail || 'hr@deepmindsoft.com'}</a>
                    {(companySocials as any).supportEmail && (
                      <>
                        <br />
                        <strong>Support:</strong> <a href={`mailto:${(companySocials as any).supportEmail}`} style={{ color: 'var(--color-text-secondary)' }}>{(companySocials as any).supportEmail}</a>
                      </>
                    )}
                  </p>
                </div>
              </div>

              <div className="contact-card glass-card">
                <span className="contact-card__icon">📞</span>
                <div>
                  <h4 className="contact-card__title">Phone & WhatsApp Support</h4>
                  <p className="contact-card__text">
                    <strong>Hotline:</strong> {companySocials.phone || '+8801889329301'}<br />
                    {(companySocials as any).whatsapp && (
                      <>
                        <strong>WhatsApp:</strong> {(companySocials as any).whatsapp}<br />
                      </>
                    )}
                    <strong>Hours:</strong> {(companySocials as any).officeHours || 'Sun–Thu: 9:00 AM – 6:00 PM (BST)'}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Grid */}
            <div className="glass-card contact__socials-box">
              <h4 className="socials-box__title">Official Communication Channels</h4>
              <div className="socials-box__grid">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                  >
                    <span className="social-pill__icon">{s.icon}</span>
                    <div className="social-pill__info">
                      <span className="social-pill__name">{s.name}</span>
                      <span className="social-pill__handle">{s.label}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="map-container glass-card">
              <div className="map-header-row">
                <span className="map-header-title">📍 Office Location Map</span>
                <a
                  href={parseGoogleMapsDirectLink((companySocials as any).googleMapsLink || (companySocials as any).googleMapsEmbedUrl, companySocials.address)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-direct-btn"
                >
                  Open in Google Maps ↗
                </a>
              </div>
              <iframe
                title="deepmind soft Office Location Map"
                src={parseGoogleMapsEmbedUrl((companySocials as any).googleMapsEmbedUrl, companySocials.address)}
                width="100%"
                height="220"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </ScrollReveal3D>

        {/* Right: Project Inquiry Form */}
        <ScrollReveal3D direction="right" delay={0.25}>
          <div className="contact__form-wrap glass-card contact__form-wrap--3d">
            {submitted ? (
              <div className="contact__success">
                <div className="success-icon">✓</div>
                <h3 className="success-title">Thank You, {formData.name}!</h3>
                <p className="success-desc">
                  Your project inquiry has been received by deepmind soft. A senior technical consultant from our Dhaka office will review your scope and get in touch within 24 hours.
                </p>
                <button
                  className="btn-secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      company: '',
                      service: 'Custom Software',
                      budget: '৳1 Lakh - ৳3 Lakh (BDT)',
                      message: '',
                    });
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact__form">
                <h3 className="form-title">Start a Project (BDT Quotation)</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="inquiry-name" className="form-label">Full Name *</label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      placeholder="e.g. Tanvir Chowdhury"
                      className="form-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="inquiry-email" className="form-label">Work Email *</label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      placeholder="tanvir@company.com"
                      className="form-input"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="inquiry-phone" className="form-label">Phone / WhatsApp Number</label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      placeholder="+880 17..."
                      className="form-input"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="inquiry-company" className="form-label">Company / Organization</label>
                    <input
                      id="inquiry-company"
                      type="text"
                      placeholder="e.g. Apex Group"
                      className="form-input"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="inquiry-service" className="form-label">Required Service</label>
                    <select
                      id="inquiry-service"
                      className="form-input form-select"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    >
                      <option value="Custom Software">Custom Software Development</option>
                      <option value="ERP Solutions">ERP Solutions</option>
                      <option value="CRM Development">CRM Development</option>
                      <option value="SaaS Platform">SaaS Platform Development</option>
                      <option value="E-Commerce">E-Commerce Web & App</option>
                      <option value="Mobile App">Mobile App (Flutter / React Native)</option>
                      <option value="Non-Profit Software">Non-Profit / NGO Software</option>
                      <option value="LTS Maintenance">LTS Maintenance & Support</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="inquiry-budget" className="form-label">Budget Estimate (BDT)</label>
                    <select
                      id="inquiry-budget"
                      className="form-input form-select"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    >
                      <option value="< ৳1 Lakh">&lt; ৳1,00,000 (Small Project / Audit)</option>
                      <option value="৳1 Lakh - ৳3 Lakh">৳1,00,000 – ৳3,00,000</option>
                      <option value="৳3 Lakh - ৳8 Lakh">৳3,00,000 – ৳8,00,000</option>
                      <option value="৳8 Lakh - ৳20 Lakh">৳8,00,000 – ৳20,00,000</option>
                      <option value="৳20 Lakh+">৳20,00,000+ (Enterprise System)</option>
                    </select>
                  </div>

                  <div className="form-group form-group--full">
                    <label htmlFor="inquiry-message" className="form-label">Project Brief & Details *</label>
                    <textarea
                      id="inquiry-message"
                      required
                      rows={4}
                      placeholder="Describe the software you need, target launch date, existing systems, or integrations..."
                      className="form-input form-textarea"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                </div>

                {submitError && (
                  <p role="alert" style={{ color: '#fca5a5', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', padding: '10px 14px', fontSize: '0.85rem', marginBottom: '1rem' }}>
                    {submitError}
                  </p>
                )}

                <button id="submit-inquiry-btn" type="submit" className="btn-primary form-submit" disabled={loading}>
                  {loading ? 'Sending to deepmind soft...' : 'Submit Project Inquiry →'}
                </button>
              </form>
            )}
          </div>
        </ScrollReveal3D>
        </div>
      </div>

      <style jsx>{`
        .contact-3d-section {
          perspective: 1200px;
        }
        .contact__3d-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .contact__3d-orb-1 {
          width: 500px; height: 500px;
          top: -100px; left: -100px;
          background: radial-gradient(circle, rgba(108,99,255,0.08) 0%, transparent 70%);
        }
        .contact__3d-orb-2 {
          width: 400px; height: 400px;
          bottom: -50px; right: -50px;
          background: radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%);
        }
        .contact__3d-ring {
          position: absolute;
          top: 25%; right: 4%;
          width: 160px; height: 160px;
          border: 1.5px dashed rgba(108,99,255,0.25);
          border-radius: 50%;
          pointer-events: none;
          animation: contactSpin3D 24s linear infinite;
        }
        @keyframes contactSpin3D {
          from { transform: perspective(800px) rotateX(45deg) rotateZ(0deg); }
          to { transform: perspective(800px) rotateX(45deg) rotateZ(360deg); }
        }

        .contact__layout {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          gap: 3rem;
          align-items: start;
          perspective: 1000px;
        }
        .contact__info {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .contact__cards {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .contact-card {
          padding: 1.75rem;
          display: flex;
          align-items: flex-start;
          gap: 1.25rem;
          background: rgba(15, 23, 42, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
        }
        .contact-card--3d {
          transform-style: preserve-3d;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s, border-color 0.3s;
        }
        .contact-card--3d:hover {
          transform: translateY(-5px) rotateX(4deg) scale(1.02);
          box-shadow: 0 16px 40px rgba(0,0,0,0.4), 0 0 20px rgba(108,99,255,0.15);
          border-color: rgba(108,99,255,0.4);
        }
        .contact__form-wrap--3d {
          transform-style: preserve-3d;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s, border-color 0.3s;
        }
        .contact__form-wrap--3d:hover {
          box-shadow: 0 20px 50px rgba(0,0,0,0.5), 0 0 30px rgba(0,212,255,0.15);
          border-color: rgba(0,212,255,0.4);
        }
        .contact-card__icon {
          font-size: 1.75rem;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .contact-card__title {
          font-size: 0.95rem;
          font-weight: 700;
          font-family: 'Space Grotesk', sans-serif;
          margin-bottom: 0.25rem;
          color: #F8FAFC;
        }
        .contact-card__text {
          font-size: 0.85rem;
          color: #94A3B8;
          line-height: 1.6;
        }
        .contact-card__badge {
          display: inline-block;
          font-size: 0.7rem;
          font-weight: 600;
          color: #00D4FF;
          background: rgba(0,212,255,0.1);
          padding: 2px 8px;
          border-radius: 4px;
          margin-top: 6px;
        }
        .contact__socials-box {
          padding: 1.5rem;
        }
        .socials-box__title {
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #CBD5E1;
          margin-bottom: 1rem;
          font-family: 'Space Grotesk', sans-serif;
        }
        .socials-box__grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
        }
        .social-pill {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 12px;
          border-radius: 8px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          text-decoration: none;
          transition: all 0.2s;
        }
        .social-pill:hover {
          background: rgba(0,212,255,0.08);
          border-color: rgba(0,212,255,0.3);
          transform: translateX(3px);
        }
        .social-pill__icon {
          font-size: 1.1rem;
        }
        .social-pill__info {
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .social-pill__name {
          font-size: 0.75rem;
          font-weight: 700;
          color: #F8FAFC;
        }
        .social-pill__handle {
          font-size: 0.65rem;
          color: #64748B;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .map-container {
          padding: 1rem;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .map-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 4px;
        }
        .map-header-title {
          font-size: 0.82rem;
          font-weight: 700;
          color: #cbd5e1;
          font-family: 'Space Grotesk', sans-serif;
        }
        .map-direct-btn {
          font-size: 0.75rem;
          font-weight: 600;
          color: #00d4ff;
          padding: 4px 10px;
          border-radius: 6px;
          background: rgba(0, 212, 255, 0.08);
          border: 1px solid rgba(0, 212, 255, 0.25);
          text-decoration: none;
          transition: all 0.2s;
        }
        .map-direct-btn:hover {
          background: rgba(0, 212, 255, 0.2);
          border-color: #00d4ff;
        }
        .contact__form-wrap {
          padding: 2.5rem;
        }
        .form-title {
          font-size: 1.35rem;
          font-weight: 700;
          font-family: 'Space Grotesk', sans-serif;
          margin-bottom: 1.75rem;
          color: #F8FAFC;
        }
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
          margin-bottom: 1.5rem;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .form-group--full {
          grid-column: 1 / -1;
        }
        .form-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: #CBD5E1;
        }
        .form-input {
          padding: 12px 16px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #F8FAFC;
          font-size: 0.9rem;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .form-input:focus {
          border-color: #00D4FF;
          background: rgba(0, 212, 255, 0.04);
        }
        .form-select {
          cursor: pointer;
        }
        .form-select option {
          background: #0D1117;
          color: #F8FAFC;
        }
        .form-textarea {
          resize: vertical;
        }
        .form-submit {
          width: 100%;
          justify-content: center;
          padding: 14px;
        }
        .contact__success {
          text-align: center;
          padding: 3rem 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        .success-icon {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: rgba(16, 185, 129, 0.15);
          color: #10B981;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.75rem;
          font-weight: bold;
          border: 2px solid #10B981;
        }
        .success-title {
          font-size: 1.5rem;
          font-weight: 700;
          font-family: 'Space Grotesk', sans-serif;
          color: #F8FAFC;
        }
        .success-desc {
          font-size: 0.95rem;
          color: #94A3B8;
          max-width: 440px;
          line-height: 1.6;
          margin-bottom: 1rem;
        }
        @media (max-width: 1024px) {
          .contact__layout {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 640px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          .socials-box__grid {
            grid-template-columns: 1fr;
          }
          .contact__form-wrap {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}
