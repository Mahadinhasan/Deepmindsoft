'use client';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import SpringElasticPhysics3D from '@/components/physics/SpringElasticPhysics3D';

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
    <section id="why-us" className="section-padding why-3d-section" style={{ background: 'var(--color-bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Spring & Elastic Physics */}
      <SpringElasticPhysics3D opacity={0.65} />

      <div className="why__glow" />
      {/* 3D background floating shapes */}
      <div className="why__3d-poly why__3d-poly-1" />
      <div className="why__3d-poly why__3d-poly-2" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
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
        </ScrollReveal3D>

        <div className="why__grid">
          {features.map((f, i) => (
            <ScrollReveal3D key={f.title} direction={i % 2 === 0 ? 'up' : 'zoom'} delay={0.1 + (i % 4) * 0.08}>
              <div className="why__card glass-card why__card--3d">
                <div className="why__card-icon">{f.icon}</div>
                <h3 className="why__card-title">{f.title}</h3>
                <p className="why__card-desc">{f.desc}</p>
                <div className="why__card-glow" />
                <div className="why__card-edge" />
              </div>
            </ScrollReveal3D>
          ))}
        </div>
      </div>

      <style jsx>{`
        .why-3d-section {
          perspective: 1200px;
        }
        .why__glow {
          position: absolute;
          bottom: 0; right: 0;
          width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        /* 3D Background Polygons */
        .why__3d-poly {
          position: absolute;
          pointer-events: none;
          transform-style: preserve-3d;
        }
        .why__3d-poly-1 {
          top: 10%; right: 4%;
          width: 90px; height: 90px;
          border: 1.5px solid rgba(108,99,255,0.25);
          border-radius: 16px;
          background: linear-gradient(135deg, rgba(108,99,255,0.06), rgba(0,212,255,0.03));
          animation: spinPoly3D 18s linear infinite;
        }
        .why__3d-poly-2 {
          bottom: 12%; left: 3%;
          width: 70px; height: 70px;
          border: 1.5px solid rgba(0,212,255,0.25);
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,212,255,0.08), transparent 70%);
          animation: spinPoly3D 14s linear infinite reverse;
        }
        @keyframes spinPoly3D {
          from { transform: perspective(800px) rotateX(0deg) rotateY(0deg); }
          to { transform: perspective(800px) rotateX(360deg) rotateY(360deg); }
        }

        .why__grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          perspective: 1000px;
        }
        .why__card {
          padding: 1.85rem;
          position: relative;
          overflow: hidden;
          background: rgba(15, 23, 42, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .why__card--3d {
          transform-style: preserve-3d;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s, border-color 0.3s;
        }
        .why__card--3d:hover {
          transform: translateY(-8px) rotateX(6deg) rotateY(-4deg) scale(1.03);
          box-shadow: 0 20px 45px rgba(0,212,255,0.2), 0 0 20px rgba(108,99,255,0.15);
          border-color: rgba(0,212,255,0.5);
        }
        .why__card-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 0%, rgba(0,212,255,0.12) 0%, transparent 70%);
          opacity: 0;
          transition: opacity 0.35s ease;
          pointer-events: none;
        }
        .why__card:hover .why__card-glow {
          opacity: 1;
        }
        .why__card-edge {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #00D4FF, transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .why__card:hover .why__card-edge {
          opacity: 1;
        }
        .why__card-icon {
          font-size: 2.25rem;
          margin-bottom: 1.1rem;
          display: inline-block;
          transition: transform 0.35s ease;
        }
        .why__card--3d:hover .why__card-icon {
          transform: scale(1.2) translateZ(18px);
        }
        .why__card-title {
          font-size: 1.05rem;
          font-weight: 700;
          margin-bottom: 0.65rem;
          font-family: 'Space Grotesk', sans-serif;
          color: #F8FAFC;
        }
        .why__card-desc {
          font-size: 0.86rem;
          color: #94A3B8;
          line-height: 1.65;
          flex-grow: 1;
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
