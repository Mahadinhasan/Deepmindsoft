'use client';

const features = [
  { icon: '🔐', title: 'Enterprise Security', desc: 'End-to-end encryption, OWASP compliance, regular penetration testing, and ISO 27001 standard protocols.' },
  { icon: '⚡', title: 'High Performance', desc: 'Sub-second page speeds, 99.99% uptime guarantees, and scalable multi-tenant cloud infrastructure.' },
  { icon: '🇧🇩', title: 'Asia/Bangladesh Time (UTC+6)', desc: 'Direct, real-time collaboration during your local working hours, plus 24/7 SLA emergency coverage.' },
  { icon: '👥', title: 'Dedicated Engineer Pods', desc: 'Full pods consisting of Lead Architects, Frontend/Backend developers, Flutter engineers, and QA specialists.' },
  { icon: '🔄', title: 'Transparent Agile Sprints', desc: '2-week sprint cycles, bi-weekly video demos, live staging links, and transparent Linear/Jira tracking.' },
  { icon: '📄', title: '100% IP & Code Ownership', desc: 'Complete intellectual property rights and clean repository source code handed over upon milestone signoff.' },
  { icon: '৳', title: 'BDT Currency Billing', desc: 'Frictionless local bank wire (BEFTN/RTGS), Cheque, bKash/Nagad digital transfers, or international wires.' },
  { icon: '📈', title: 'Scalability from Day 1', desc: 'Architected to seamlessly scale from initial launch to millions of concurrent transactions with zero friction.' },
];

export default function WhyUsSection() {
  return (
    <section id="why-us" className="section-padding" style={{ background: 'var(--color-bg-secondary)', position: 'relative' }}>
      <div className="why__glow" />
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge" style={{ display: 'inline-flex' }}>Why deepmind soft</div>
          <h2 className="section-title">
            8 Reasons Enterprises{' '}
            <span className="gradient-text">Choose deepmind soft</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            From high-growth Bangladesh startups to global industry leaders — here's why 200+ clients trust deepmind soft for their mission-critical software.
          </p>
        </div>

        <div className="why__grid">
          {features.map((f, i) => (
            <div key={f.title} className="why__card glass-card" style={{ animationDelay: `${i * 0.07}s` }}>
              <div className="why__card-icon">{f.icon}</div>
              <h3 className="why__card-title">{f.title}</h3>
              <p className="why__card-desc">{f.desc}</p>
              <div className="why__card-glow" />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .why__glow {
          position: absolute;
          bottom: 0; right: 0;
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .why__grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.25rem;
        }
        .why__card {
          padding: 1.75rem;
          position: relative;
          overflow: hidden;
          cursor: default;
        }
        .why__card:hover .why__card-glow {
          opacity: 1;
        }
        .why__card-glow {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(0,212,255,0.06) 0%, rgba(108,99,255,0.04) 100%);
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none;
        }
        .why__card-icon {
          font-size: 2rem;
          margin-bottom: 1rem;
        }
        .why__card-title {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 0.625rem;
          font-family: 'Space Grotesk', sans-serif;
          color: #F8FAFC;
        }
        .why__card-desc {
          font-size: 0.85rem;
          color: #64748B;
          line-height: 1.65;
        }
        @media (max-width: 1024px) {
          .why__grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .why__grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
