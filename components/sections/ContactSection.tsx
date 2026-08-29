'use client';
import { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';

export default function ContactSection() {
  const { data, refreshData } = useSiteData();
  const companySocials = data.companySocials || {
    facebook: 'https://facebook.com/deepmindsoft',
    instagram: 'https://instagram.com/deepmindsoft',
    github: 'https://github.com/deepmindsoft',
    tiktok: 'https://tiktok.com/@deepmindsoft',
    email: 'contact@deepmindsoft.com',
    phone: '+880 1700-000000',
    address: 'House 24, Road 11, Block D, Banani, Dhaka 1213, Bangladesh',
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        await refreshData();
      }
    } catch (err) {
      console.error('Inquiry submission error:', err);
    } finally {
      setLoading(false);
      setSubmitted(true);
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
    <section id="contact" className="section-padding" style={{ background: 'var(--color-bg)', position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge" style={{ display: 'inline-flex' }}>Connect With Us</div>
          <h2 className="section-title">
            Let's Build Something <span className="gradient-text">Great Together</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Get in touch with deepmind soft engineers in Dhaka, Bangladesh. We respond to all project inquiries within 24 business hours.
          </p>
        </div>

        <div className="contact__layout">
          {/* Left: Contact Info & Map */}
          <div className="contact__info">
            <div className="contact__cards">
              <div className="contact-card glass-card">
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
                    <strong>Inquiries:</strong> <a href={`mailto:${companySocials.email}`} style={{ color: '#00d4ff' }}>{companySocials.email}</a><br />
                    <strong>Careers:</strong> <a href={`mailto:${(companySocials as any).careersEmail || 'hr@deepmindsoft.com'}`} style={{ color: '#cbd5e1' }}>{(companySocials as any).careersEmail || 'hr@deepmindsoft.com'}</a>
                    {(companySocials as any).supportEmail && (
                      <>
                        <br />
                        <strong>Support:</strong> <a href={`mailto:${(companySocials as any).supportEmail}`} style={{ color: '#cbd5e1' }}>{(companySocials as any).supportEmail}</a>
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
                    <strong>Hotline:</strong> {companySocials.phone || '+880 1700-000000'}<br />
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
                {(companySocials as any).googleMapsLink && (
                  <a
                    href={(companySocials as any).googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="map-direct-btn"
                  >
                    Open in Google Maps ↗
                  </a>
                )}
              </div>
              <iframe
                title="deepmind soft Office Location Map"
                src={(companySocials as any).googleMapsEmbedUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.050541784918!2d90.40310337589724!3d23.780327387600705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7715a40c603%3A0xec01cd75f33139f7!2sBanani%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd"}
                width="100%"
                height="220"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Project Inquiry Form */}
          <div className="contact__form-wrap glass-card">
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

                <button id="submit-inquiry-btn" type="submit" className="btn-primary form-submit" disabled={loading}>
                  {loading ? 'Sending to deepmind soft...' : 'Submit Project Inquiry →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact__layout {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          gap: 3rem;
          align-items: start;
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
          padding: 1.5rem;
          display: flex;
          align-items: flex-start;
          gap: 1.25rem;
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
