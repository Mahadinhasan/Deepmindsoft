'use client';
import React, { useState, useEffect } from 'react';
import { useSiteData } from '@/lib/DataContext';

export default function HeroManager() {
  const { data, updateHeroContent } = useSiteData();
  const hero = data.heroContent || ({} as any);

  const [toast, setToast] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Form State
  const [form, setForm] = useState({
    badge: hero.badge || '🇧🇩 Asia/Bangladesh • UTC +6 • Technology You Can Trust',
    titleMain: hero.titleMain || 'Enterprise Software',
    titleGradient: hero.titleGradient || 'By Deepmind soft',
    subtitle: hero.subtitle || 'Deepmind soft delivers mission-critical custom software, ERP, CRM, SaaS platforms, and mobile apps that empower leading businesses in Bangladesh and worldwide.',
    primaryCtaText: hero.primaryCtaText || 'Start Your Project (BDT)',
    primaryCtaLink: hero.primaryCtaLink || '#contact',
    secondaryCtaText: hero.secondaryCtaText || 'View Our Work',
    secondaryCtaLink: hero.secondaryCtaLink || '#portfolio',
    techBadges: Array.isArray(hero.techBadges) ? hero.techBadges.join(', ') : 'Next.js, React, Node.js, Flutter, AWS, Python, PostgreSQL, bKash API',
    
    // Stats
    stat1Num: hero.stats?.[0]?.num || '500+',
    stat1Label: hero.stats?.[0]?.label || 'Projects Done',
    stat2Num: hero.stats?.[1]?.num || '200+',
    stat2Label: hero.stats?.[1]?.label || 'Happy Clients',
    stat3Num: hero.stats?.[2]?.num || '98%',
    stat3Label: hero.stats?.[2]?.label || 'Satisfaction',
    stat4Num: hero.stats?.[3]?.num || '10+',
    stat4Label: hero.stats?.[3]?.label || 'Years Experience',

    // Mockup
    mockupTitle: hero.mockup?.title || 'Deepmind soft — Enterprise ERP (BDT)',
    kpi1Label: hero.mockup?.kpis?.[0]?.label || 'Monthly Revenue',
    kpi1Val: hero.mockup?.kpis?.[0]?.val || '৳ 2.8 Cr',
    kpi1Change: hero.mockup?.kpis?.[0]?.change || '+18%',
    kpi2Label: hero.mockup?.kpis?.[1]?.label || 'Active Projects',
    kpi2Val: hero.mockup?.kpis?.[1]?.val || '142',
    kpi2Change: hero.mockup?.kpis?.[1]?.change || '+12%',
    kpi3Label: hero.mockup?.kpis?.[2]?.label || 'Engineers',
    kpi3Val: hero.mockup?.kpis?.[2]?.val || '100+',
    kpi3Change: hero.mockup?.kpis?.[2]?.change || '+25%',
    mockupProjects: Array.isArray(hero.mockup?.showcaseProjects) 
      ? hero.mockup.showcaseProjects.join(', ') 
      : 'CarePoint Healthcare ERP, ApexFin CRM, DeshiBazar App, SkillUp LMS',
  });

  // Sync state when context data loads
  useEffect(() => {
    if (data.heroContent) {
      const h = data.heroContent;
      setForm({
        badge: h.badge || '🇧🇩 Asia/Bangladesh • UTC +6 • Technology You Can Trust',
        titleMain: h.titleMain || 'Enterprise Software',
        titleGradient: h.titleGradient || 'By Deepmind soft',
        subtitle: h.subtitle || 'Deepmind soft delivers mission-critical custom software, ERP, CRM, SaaS platforms, and mobile apps that empower leading businesses in Bangladesh and worldwide.',
        primaryCtaText: h.primaryCtaText || 'Start Your Project (BDT)',
        primaryCtaLink: h.primaryCtaLink || '#contact',
        secondaryCtaText: h.secondaryCtaText || 'View Our Work',
        secondaryCtaLink: h.secondaryCtaLink || '#portfolio',
        techBadges: Array.isArray(h.techBadges) ? h.techBadges.join(', ') : 'Next.js, React, Node.js, Flutter, AWS, Python, PostgreSQL, bKash API',
        
        stat1Num: h.stats?.[0]?.num || '500+',
        stat1Label: h.stats?.[0]?.label || 'Projects Done',
        stat2Num: h.stats?.[1]?.num || '200+',
        stat2Label: h.stats?.[1]?.label || 'Happy Clients',
        stat3Num: h.stats?.[2]?.num || '98%',
        stat3Label: h.stats?.[2]?.label || 'Satisfaction',
        stat4Num: h.stats?.[3]?.num || '10+',
        stat4Label: h.stats?.[3]?.label || 'Years Experience',

        mockupTitle: h.mockup?.title || 'Deepmind soft — Enterprise ERP (BDT)',
        kpi1Label: h.mockup?.kpis?.[0]?.label || 'Monthly Revenue',
        kpi1Val: h.mockup?.kpis?.[0]?.val || '৳ 2.8 Cr',
        kpi1Change: h.mockup?.kpis?.[0]?.change || '+18%',
        kpi2Label: h.mockup?.kpis?.[1]?.label || 'Active Projects',
        kpi2Val: h.mockup?.kpis?.[1]?.val || '142',
        kpi2Change: h.mockup?.kpis?.[1]?.change || '+12%',
        kpi3Label: h.mockup?.kpis?.[2]?.label || 'Engineers',
        kpi3Val: h.mockup?.kpis?.[2]?.val || '100+',
        kpi3Change: h.mockup?.kpis?.[2]?.change || '+25%',
        mockupProjects: Array.isArray(h.mockup?.showcaseProjects) 
          ? h.mockup.showcaseProjects.join(', ') 
          : 'CarePoint Healthcare ERP, ApexFin CRM, DeshiBazar App, SkillUp LMS',
      });
    }
  }, [data.heroContent]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    const payload = {
      badge: form.badge,
      titleMain: form.titleMain,
      titleGradient: form.titleGradient,
      subtitle: form.subtitle,
      primaryCtaText: form.primaryCtaText,
      primaryCtaLink: form.primaryCtaLink,
      secondaryCtaText: form.secondaryCtaText,
      secondaryCtaLink: form.secondaryCtaLink,
      stats: [
        { num: form.stat1Num, label: form.stat1Label },
        { num: form.stat2Num, label: form.stat2Label },
        { num: form.stat3Num, label: form.stat3Label },
        { num: form.stat4Num, label: form.stat4Label },
      ],
      techBadges: form.techBadges.split(',').map((t) => t.trim()).filter(Boolean),
      mockup: {
        title: form.mockupTitle,
        kpis: [
          { label: form.kpi1Label, val: form.kpi1Val, change: form.kpi1Change },
          { label: form.kpi2Label, val: form.kpi2Val, change: form.kpi2Change },
          { label: form.kpi3Label, val: form.kpi3Val, change: form.kpi3Change },
        ],
        showcaseProjects: form.mockupProjects.split(',').map((p) => p.trim()).filter(Boolean),
      },
    };

    const ok = await updateHeroContent(payload);
    setIsSaving(false);
    if (ok) {
      showToast('Hero section content updated and published live!');
    } else {
      showToast('Error saving hero content');
    }
  };

  return (
    <div className="crud-container">
      {toast && <div className="admin-toast">{toast}</div>}

      <div className="crud-header">
        <div>
          <h2 className="crud-title">Hero Section & Branding Manager</h2>
          <p className="crud-subtitle">
            Customize the landing page headline, value propositions, CTA buttons, metrics, and ERP dashboard mockup in real-time.
          </p>
        </div>
      </div>

      {/* Live Hero Banner Preview Box */}
      <div className="hero-preview-card">
        <div className="preview-top-badge">
          <span>● LIVE PREVIEW</span>
        </div>
        <div className="preview-badge-pill">
          <span className="live-dot" /> {form.badge}
        </div>
        <h1 className="preview-title">
          {form.titleMain}<br />
          <span className="preview-gradient">{form.titleGradient}</span>
        </h1>
        <p className="preview-subtitle">{form.subtitle}</p>
        <div className="preview-cta-row">
          <span className="preview-btn primary">{form.primaryCtaText} →</span>
          <span className="preview-btn secondary">{form.secondaryCtaText}</span>
        </div>
        <div className="preview-stats-row">
          <div className="p-stat"><span className="p-num">{form.stat1Num}</span><span className="p-lbl">{form.stat1Label}</span></div>
          <div className="p-stat"><span className="p-num">{form.stat2Num}</span><span className="p-lbl">{form.stat2Label}</span></div>
          <div className="p-stat"><span className="p-num">{form.stat3Num}</span><span className="p-lbl">{form.stat3Label}</span></div>
          <div className="p-stat"><span className="p-num">{form.stat4Num}</span><span className="p-lbl">{form.stat4Label}</span></div>
        </div>
      </div>

      <form onSubmit={handleSave} className="hero-editor-form">
        {/* Section 1: Main Copy & Typography */}
        <div className="editor-card">
          <div className="card-header">
            <span className="card-icon">✨</span>
            <div>
              <h3 className="card-title">Main Headline & Taglines</h3>
              <p className="card-subtitle">Control the first headline and positioning seen by visitors</p>
            </div>
          </div>

          <div className="form-group">
            <label>Location & Trust Badge *</label>
            <input
              type="text"
              required
              placeholder="e.g. 🇧🇩 Asia/Bangladesh • UTC +6 • Technology You Can Trust"
              value={form.badge}
              onChange={(e) => setForm({ ...form, badge: e.target.value })}
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Main Headline (Line 1) *</label>
              <input
                type="text"
                required
                placeholder="Enterprise Software"
                value={form.titleMain}
                onChange={(e) => setForm({ ...form, titleMain: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Gradient Accent Title (Line 2) *</label>
              <input
                type="text"
                required
                placeholder="By Deepmind soft"
                value={form.titleGradient}
                onChange={(e) => setForm({ ...form, titleGradient: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Hero Subtitle / Description *</label>
            <textarea
              rows={3}
              required
              placeholder="Deepmind soft delivers mission-critical custom software, ERP, CRM, SaaS platforms..."
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            />
          </div>
        </div>

        {/* Section 2: Call-to-Action Buttons */}
        <div className="editor-card">
          <div className="card-header">
            <span className="card-icon">🔘</span>
            <div>
              <h3 className="card-title">Call-To-Action (CTA) Buttons</h3>
              <p className="card-subtitle">Configure primary inquiry button and portfolio navigation</p>
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Primary Button Text *</label>
              <input
                type="text"
                required
                placeholder="Start Your Project (BDT)"
                value={form.primaryCtaText}
                onChange={(e) => setForm({ ...form, primaryCtaText: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Primary Button Link (#id or URL) *</label>
              <input
                type="text"
                required
                placeholder="#contact"
                value={form.primaryCtaLink}
                onChange={(e) => setForm({ ...form, primaryCtaLink: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label>Secondary Button Text *</label>
              <input
                type="text"
                required
                placeholder="View Our Work"
                value={form.secondaryCtaText}
                onChange={(e) => setForm({ ...form, secondaryCtaText: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Secondary Button Link (#id or URL) *</label>
              <input
                type="text"
                required
                placeholder="#portfolio"
                value={form.secondaryCtaLink}
                onChange={(e) => setForm({ ...form, secondaryCtaLink: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Section 3: Hero Metrics & Numbers */}
        <div className="editor-card">
          <div className="card-header">
            <span className="card-icon">📊</span>
            <div>
              <h3 className="card-title">Key Performance Statistics</h3>
              <p className="card-subtitle">4 prominent metrics displayed directly underneath CTA buttons</p>
            </div>
          </div>

          <div className="form-row-4">
            <div className="form-group">
              <label>Stat 1 Number</label>
              <input
                type="text"
                placeholder="500+"
                value={form.stat1Num}
                onChange={(e) => setForm({ ...form, stat1Num: e.target.value })}
              />
              <input
                type="text"
                placeholder="Projects Done"
                value={form.stat1Label}
                onChange={(e) => setForm({ ...form, stat1Label: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Stat 2 Number</label>
              <input
                type="text"
                placeholder="200+"
                value={form.stat2Num}
                onChange={(e) => setForm({ ...form, stat2Num: e.target.value })}
              />
              <input
                type="text"
                placeholder="Happy Clients"
                value={form.stat2Label}
                onChange={(e) => setForm({ ...form, stat2Label: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Stat 3 Number</label>
              <input
                type="text"
                placeholder="98%"
                value={form.stat3Num}
                onChange={(e) => setForm({ ...form, stat3Num: e.target.value })}
              />
              <input
                type="text"
                placeholder="Satisfaction"
                value={form.stat3Label}
                onChange={(e) => setForm({ ...form, stat3Label: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Stat 4 Number</label>
              <input
                type="text"
                placeholder="10+"
                value={form.stat4Num}
                onChange={(e) => setForm({ ...form, stat4Num: e.target.value })}
              />
              <input
                type="text"
                placeholder="Years Experience"
                value={form.stat4Label}
                onChange={(e) => setForm({ ...form, stat4Label: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Section 4: Floating Tech Badges & ERP Mockup */}
        <div className="editor-card">
          <div className="card-header">
            <span className="card-icon">🖥️</span>
            <div>
              <h3 className="card-title">Interactive ERP Mockup & Floating Badges</h3>
              <p className="card-subtitle">Configure floating tech pill badges and interactive card elements</p>
            </div>
          </div>

          <div className="form-group">
            <label>Floating Tech Badges (Comma-separated)</label>
            <input
              type="text"
              placeholder="Next.js, React, Node.js, Flutter, AWS, Python, PostgreSQL, bKash API"
              value={form.techBadges}
              onChange={(e) => setForm({ ...form, techBadges: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Mockup Card Header Title</label>
            <input
              type="text"
              placeholder="Deepmind soft — Enterprise ERP (BDT)"
              value={form.mockupTitle}
              onChange={(e) => setForm({ ...form, mockupTitle: e.target.value })}
            />
          </div>

          <div className="form-row-3">
            <div className="form-group">
              <label>KPI 1 (Revenue)</label>
              <input
                type="text"
                placeholder="Label (e.g. Monthly Revenue)"
                value={form.kpi1Label}
                onChange={(e) => setForm({ ...form, kpi1Label: e.target.value })}
              />
              <input
                type="text"
                placeholder="Value (e.g. ৳ 2.8 Cr)"
                value={form.kpi1Val}
                onChange={(e) => setForm({ ...form, kpi1Val: e.target.value })}
              />
              <input
                type="text"
                placeholder="Change (e.g. +18%)"
                value={form.kpi1Change}
                onChange={(e) => setForm({ ...form, kpi1Change: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>KPI 2 (Active Projects)</label>
              <input
                type="text"
                placeholder="Label (e.g. Active Projects)"
                value={form.kpi2Label}
                onChange={(e) => setForm({ ...form, kpi2Label: e.target.value })}
              />
              <input
                type="text"
                placeholder="Value (e.g. 142)"
                value={form.kpi2Val}
                onChange={(e) => setForm({ ...form, kpi2Val: e.target.value })}
              />
              <input
                type="text"
                placeholder="Change (e.g. +12%)"
                value={form.kpi2Change}
                onChange={(e) => setForm({ ...form, kpi2Change: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>KPI 3 (Team Size)</label>
              <input
                type="text"
                placeholder="Label (e.g. Engineers)"
                value={form.kpi3Label}
                onChange={(e) => setForm({ ...form, kpi3Label: e.target.value })}
              />
              <input
                type="text"
                placeholder="Value (e.g. 100+)"
                value={form.kpi3Val}
                onChange={(e) => setForm({ ...form, kpi3Val: e.target.value })}
              />
              <input
                type="text"
                placeholder="Change (e.g. +25%)"
                value={form.kpi3Change}
                onChange={(e) => setForm({ ...form, kpi3Change: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Showcase Live Deliveries inside Mockup (Comma-separated)</label>
            <input
              type="text"
              placeholder="CarePoint Healthcare ERP, ApexFin CRM, DeshiBazar App, SkillUp LMS"
              value={form.mockupProjects}
              onChange={(e) => setForm({ ...form, mockupProjects: e.target.value })}
            />
          </div>
        </div>

        <div className="form-actions-sticky">
          <button type="submit" className="btn-primary-admin" disabled={isSaving}>
            {isSaving ? 'Saving Changes...' : '💾 Save & Publish Hero Section'}
          </button>
        </div>
      </form>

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
        .hero-preview-card {
          background: linear-gradient(135deg, rgba(13, 20, 36, 0.95), rgba(6, 9, 19, 0.95));
          border: 1px solid rgba(0, 212, 255, 0.25);
          border-radius: 18px;
          padding: 2rem;
          position: relative;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4), 0 0 40px rgba(0, 212, 255, 0.08);
        }
        .preview-top-badge {
          position: absolute;
          top: 1rem;
          right: 1.25rem;
          font-size: 0.7rem;
          font-weight: 800;
          color: #10b981;
          letter-spacing: 0.05em;
        }
        .preview-badge-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(0, 212, 255, 0.1);
          border: 1px solid rgba(0, 212, 255, 0.3);
          color: #00d4ff;
          font-size: 0.78rem;
          font-weight: 700;
          padding: 4px 12px;
          border-radius: 999px;
          margin-bottom: 1rem;
        }
        .live-dot {
          width: 7px;
          height: 7px;
          background: #10b981;
          border-radius: 50%;
        }
        .preview-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.8rem;
          font-weight: 900;
          color: white;
          margin: 0 0 0.75rem;
          line-height: 1.2;
        }
        .preview-gradient {
          background: linear-gradient(135deg, #6c63ff, #00d4ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .preview-subtitle {
          font-size: 0.92rem;
          color: #94a3b8;
          line-height: 1.6;
          max-width: 650px;
          margin: 0 0 1.25rem;
        }
        .preview-cta-row {
          display: flex;
          gap: 12px;
          margin-bottom: 1.5rem;
        }
        .preview-btn {
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 0.82rem;
          font-weight: 700;
        }
        .preview-btn.primary {
          background: linear-gradient(135deg, #6c63ff, #00d4ff);
          color: white;
        }
        .preview-btn.secondary {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #cbd5e1;
        }
        .preview-stats-row {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding-top: 1rem;
        }
        .p-stat {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .p-num {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.2rem;
          font-weight: 800;
          color: #00d4ff;
        }
        .p-lbl {
          font-size: 0.72rem;
          color: #64748b;
        }
        .hero-editor-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .editor-card {
          background: rgba(13, 20, 36, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          padding-bottom: 0.75rem;
        }
        .card-icon {
          font-size: 1.5rem;
          background: rgba(108, 99, 255, 0.12);
          border: 1px solid rgba(108, 99, 255, 0.2);
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .card-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: white;
          margin: 0;
        }
        .card-subtitle {
          font-size: 0.78rem;
          color: #94a3b8;
          margin: 2px 0 0;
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
        .form-group input:focus,
        .form-group textarea:focus {
          border-color: #6c63ff;
        }
        .form-actions-sticky {
          display: flex;
          justify-content: flex-end;
          padding-top: 1rem;
        }
        .btn-primary-admin {
          padding: 12px 28px;
          border-radius: 10px;
          background: linear-gradient(135deg, #6c63ff, #00d4ff);
          border: none;
          color: white;
          font-weight: 700;
          font-size: 0.95rem;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(108, 99, 255, 0.35);
          transition: all 0.2s;
        }
        .btn-primary-admin:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(0, 212, 255, 0.45);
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
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        }
        @media (max-width: 900px) {
          .form-row-2,
          .form-row-3,
          .form-row-4 {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
