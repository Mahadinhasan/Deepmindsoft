'use client';

const stats = [
  { value: '2014', label: 'Established in Dhaka', suffix: '' },
  { value: '500', label: 'Projects Delivered', suffix: '+' },
  { value: '200', label: 'Enterprise Clients', suffix: '+' },
  { value: '98', label: 'Client Satisfaction', suffix: '%' },
];

const achievements = [
  '🏆 Top Rated Software Development Company — Asia/Bangladesh',
  '🌟 ISO 9001:2015 Certified for Software Quality Engineering',
  '🔐 SOC 2 Type II & OWASP Level 3 Security Compliant',
  '🌍 Serving leading enterprises in Bangladesh & 30+ countries',
  '📱 5M+ active users powered by deepmind soft mobile applications',
  '⚡ 99.99% average cloud uptime across enterprise clients',
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding" style={{ background: 'var(--color-bg-secondary)', position: 'relative' }}>
      <div className="about__glow" />
      <div className="container">
        <div className="about__grid">
          {/* Left */}
          <div className="about__left">
            <div className="section-badge">About deepmind soft</div>
            <h2 className="section-title">
              Engineering Custom Software{' '}
              <span className="gradient-text">You Can Trust</span>
            </h2>
            <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
              Headquartered in Dhaka, Bangladesh (UTC+6), deepmind soft has evolved into a premier full-cycle software engineering firm, delivering mission-critical platforms, ERP, CRM, and bespoke solutions for enterprises, high-growth startups, and institutions worldwide.
            </p>
            <p className="section-subtitle" style={{ marginBottom: '2.5rem' }}>
              We blend local market mastery (BDT payment rails, local logistics integrations, regulatory frameworks) with global software architecture standards.
            </p>

            {/* CEO Quote */}
            <div className="about__quote glass-card">
              <svg className="about__quote-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
              </svg>
              <p className="about__quote-text">
                "Our guiding philosophy is simple: Technology You Can Trust. We build every system with architectural integrity, transparent communication, and unyielding commitment to your long-term success."
              </p>
              <div className="about__quote-author">
                <div className="about__quote-avatar">MH</div>
                <div>
                  <div className="about__quote-name">Mehedi Hasan</div>
                  <div className="about__quote-role">Founder & CEO, deepmind soft (Dhaka, Bangladesh)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="about__right">
            {/* Stats */}
            <div className="about__stats">
              {stats.map((s) => (
                <div key={s.label} className="about__stat glass-card">
                  <span className="about__stat-value gradient-text">{s.value}{s.suffix}</span>
                  <span className="about__stat-label">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Achievements */}
            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, marginBottom: '1.25rem', fontSize: '1rem', color: '#F8FAFC' }}>
                Key Milestones & Accreditations
              </h3>
              <ul className="about__achievements">
                {achievements.map((a) => (
                  <li key={a} className="about__achievement">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about__glow {
          position: absolute;
          top: 0; left: 50%;
          transform: translateX(-50%);
          width: 800px; height: 300px;
          background: radial-gradient(ellipse, rgba(0,212,255,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .about__grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }
        .about__quote {
          padding: 1.75rem;
          border-left: 3px solid #00D4FF;
          position: relative;
        }
        .about__quote-icon {
          width: 24px; height: 24px;
          color: rgba(0,212,255,0.4);
          margin-bottom: 1rem;
        }
        .about__quote-text {
          font-size: 0.95rem;
          color: #94A3B8;
          line-height: 1.75;
          font-style: italic;
          margin-bottom: 1.5rem;
        }
        .about__quote-author {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .about__quote-avatar {
          width: 42px; height: 42px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6C63FF, #00D4FF);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.8rem; font-weight: 800;
          color: white; flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(0,212,255,0.3);
        }
        .about__quote-name { font-weight: 700; font-size: 0.9rem; color: #F8FAFC; }
        .about__quote-role { font-size: 0.75rem; color: #64748B; }
        .about__stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        .about__stat {
          padding: 1.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .about__stat-value {
          font-size: 2rem;
          font-weight: 900;
          font-family: 'Space Grotesk', sans-serif;
        }
        .about__stat-label { font-size: 0.8rem; color: #64748B; font-weight: 500; }
        .about__achievements { list-style: none; display: flex; flex-direction: column; gap: 0.75rem; }
        .about__achievement { font-size: 0.875rem; color: #94A3B8; display: flex; align-items: flex-start; gap: 8px; }
        @media (max-width: 1024px) {
          .about__grid { grid-template-columns: 1fr; gap: 3rem; }
        }
      `}</style>
    </section>
  );
}
