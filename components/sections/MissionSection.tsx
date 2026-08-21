'use client';

const values = [
  { icon: '⚖️', title: 'Integrity', desc: 'We say what we mean and do what we say. Honest communication, transparent pricing, and zero hidden agendas.' },
  { icon: '🎯', title: 'Client First', desc: 'Your success is our success. Every decision we make starts with "what is best for the client?"' },
  { icon: '💡', title: 'Innovation', desc: 'We stay on the bleeding edge so you don\'t have to. Continuous learning is baked into our culture.' },
  { icon: '🏆', title: 'Excellence', desc: 'We don\'t ship average. Every line of code, every pixel, every API response — crafted to the highest standard.' },
];

export default function MissionSection() {
  return (
    <section id="mission" className="section-padding" style={{ background: 'var(--color-bg)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge" style={{ display: 'inline-flex' }}>Our Purpose</div>
          <h2 className="section-title">
            Mission, Vision &{' '}
            <span className="gradient-text">Core Values</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            The principles that guide every line of code, every client relationship, and every decision we make.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="mission__cards">
          <div className="mission__card glass-card mission__card--primary">
            <div className="mission__card-icon">🚀</div>
            <h3 className="mission__card-label">Our Mission</h3>
            <p className="mission__card-text">
              To empower businesses of every size with custom software that solves real problems, scales with growth, and delivers measurable ROI — without compromise on quality, security, or timeline.
            </p>
          </div>

          <div className="mission__card glass-card mission__card--secondary">
            <div className="mission__card-icon">🌐</div>
            <h3 className="mission__card-label">Our Vision</h3>
            <p className="mission__card-text">
              To be the world's most trusted software partner — known not just for the products we build, but for the lasting impact we create and the relationships we nurture along the way.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: '1.5rem', textAlign: 'center', marginBottom: '2rem', marginTop: '4rem' }}>
          Core Values
        </h3>
        <div className="grid-4">
          {values.map((v) => (
            <div key={v.title} className="value-card glass-card">
              <div className="value-card__icon">{v.icon}</div>
              <h4 className="value-card__title">{v.title}</h4>
              <p className="value-card__desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .mission__cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
        .mission__card {
          padding: 2.5rem;
          position: relative;
          overflow: hidden;
        }
        .mission__card--primary {
          border-left: 3px solid #6C63FF;
        }
        .mission__card--secondary {
          border-left: 3px solid #00D4FF;
        }
        .mission__card-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }
        .mission__card-label {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #6C63FF;
          margin-bottom: 1rem;
          font-family: 'Inter', sans-serif;
        }
        .mission__card--secondary .mission__card-label { color: #00D4FF; }
        .mission__card-text {
          font-size: 1rem;
          color: #94A3B8;
          line-height: 1.75;
        }
        .value-card {
          padding: 2rem;
          text-align: center;
        }
        .value-card__icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }
        .value-card__title {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 0.75rem;
          font-family: 'Space Grotesk', sans-serif;
        }
        .value-card__desc {
          font-size: 0.875rem;
          color: #64748B;
          line-height: 1.65;
        }
        @media (max-width: 768px) {
          .mission__cards { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
