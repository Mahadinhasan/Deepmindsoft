'use client';
import { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import SpringElasticPhysics3D from '@/components/physics/SpringElasticPhysics3D';

export default function SupportPlansSection() {
  const { data } = useSiteData();
  const supportPlans = data.supportPlans || [];
  const [annual, setAnnual] = useState(false);

  return (
    <section id="support" className="section-padding support-3d-section" style={{ background: 'var(--color-bg)', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Spring & Elastic Physics */}
      <SpringElasticPhysics3D opacity={0.65} />

      {/* 3D background decorations */}
      <div className="support__3d-ring support__3d-ring-1" />
      <div className="support__3d-ring support__3d-ring-2" />
      <div className="support__glow" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div className="section-badge" style={{ display: 'inline-flex' }}>LTS & Maintenance</div>
            <h2 className="section-title">
              Enterprise Support <span className="gradient-text">Plans (BDT)</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto 2rem' }}>
              Ensure 24/7 high availability, security patches, and localized SLA support across Bangladesh (UTC+6).
            </p>

            {/* Toggle */}
            <div className="price-toggle">
              <span className={!annual ? 'toggle-active' : ''}>Monthly Billing</span>
              <button
                id="support-billing-toggle"
                className={`toggle-btn ${annual ? 'toggled' : ''}`}
                onClick={() => setAnnual((v) => !v)}
                aria-label="Toggle billing period"
              >
                <span className="toggle-knob" />
              </button>
              <span className={annual ? 'toggle-active' : ''}>
                Annual Contract
                <span className="toggle-save">Save ~18%</span>
              </span>
            </div>
          </div>
        </ScrollReveal3D>

        <div className="plans__grid">
          {supportPlans.map((plan: any, i: number) => (
            <ScrollReveal3D key={plan.name} direction={i === 0 ? 'left' : i === 1 ? 'up' : 'right'} delay={0.1 * i}>
              <div className={`plan-card glass-card plan-card--3d ${plan.highlight ? 'plan-card--highlight' : ''}`}>
                {plan.highlight && (
                  <div className="plan-card__popular-badge">Most Popular SLA</div>
                )}
                <div className="plan-card__header">
                  <h3 className="plan-card__name">{plan.name}</h3>
                  <p className="plan-card__desc">{plan.description}</p>
                  <div className="plan-card__price">
                    <span className="plan-card__currency">{plan.currency}</span>
                    <span className="plan-card__amount">
                      {(annual ? plan.annualPrice : plan.monthlyPrice).toLocaleString()}
                    </span>
                    <span className="plan-card__period">/mo</span>
                  </div>
                  {annual && (
                    <div className="plan-card__billed">Billed annually in BDT</div>
                  )}
                </div>

                <div className="plan-card__divider" />

                <ul className="plan-card__features">
                  {plan.features.map((f: string) => (
                    <li key={f} className="plan-feature plan-feature--included">
                      <span className="plan-feature__icon plan-feature__icon--check">✓</span>
                      {f}
                    </li>
                  ))}
                  {plan.notIncluded.map((f: string) => (
                    <li key={f} className="plan-feature plan-feature--excluded">
                      <span className="plan-feature__icon plan-feature__icon--x">✕</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a href="#contact" className={plan.highlight ? 'btn-primary' : 'btn-secondary'} style={{ textAlign: 'center', marginTop: 'auto' }}>
                  Select {plan.name}
                </a>
              </div>
            </ScrollReveal3D>
          ))}
        </div>
      </div>

      <style jsx>{`
        .support-3d-section {
          perspective: 1200px;
        }
        .support__glow {
          position: absolute;
          top: 30%; left: 50%;
          transform: translate(-50%, -50%);
          width: 800px; height: 500px;
          background: radial-gradient(ellipse, rgba(0,212,255,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .support__3d-ring {
          position: absolute;
          border-radius: 50%;
          border: 1.5px dashed rgba(0,212,255,0.25);
          pointer-events: none;
        }
        .support__3d-ring-1 {
          width: 280px; height: 280px;
          top: 15%; right: -50px;
          animation: supportSpin3D 25s linear infinite;
        }
        .support__3d-ring-2 {
          width: 180px; height: 180px;
          bottom: 10%; left: -40px;
          border-color: rgba(108,99,255,0.25);
          animation: supportSpin3D 18s linear infinite reverse;
        }
        @keyframes supportSpin3D {
          from { transform: perspective(800px) rotateX(50deg) rotateZ(0deg); }
          to { transform: perspective(800px) rotateX(50deg) rotateZ(360deg); }
        }

        .price-toggle {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-size: 0.9rem;
          font-weight: 500;
          color: #64748B;
        }
        .toggle-active { color: var(--color-text); font-weight: 700; }
        .toggle-btn {
          width: 52px; height: 28px;
          border-radius: 999px;
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.15);
          position: relative;
          cursor: pointer;
          transition: background 0.3s;
        }
        .toggle-btn.toggled {
          background: linear-gradient(135deg, #6C63FF, #00D4FF);
          border-color: transparent;
        }
        .toggle-knob {
          position: absolute;
          top: 3px; left: 3px;
          width: 20px; height: 20px;
          border-radius: 50%;
          background: white;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        .toggle-btn.toggled .toggle-knob { transform: translateX(24px); }
        .toggle-save {
          font-size: 0.7rem;
          font-weight: 700;
          padding: 3px 10px;
          background: rgba(16,185,129,0.15);
          border: 1px solid rgba(16,185,129,0.3);
          border-radius: 999px;
          color: #10B981;
          margin-left: 6px;
        }
        .plans__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          align-items: stretch;
          perspective: 1000px;
        }
        .plan-card {
          padding: 2.25rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          position: relative;
          overflow: hidden;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 22px;
          height: 100%;
        }
        .plan-card--3d {
          transform-style: preserve-3d;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s, border-color 0.3s;
        }
        .plan-card--3d:hover {
          transform: translateY(-10px) rotateX(6deg) scale(1.02);
          box-shadow: 0 25px 60px rgba(0,0,0,0.5), 0 0 30px rgba(0,212,255,0.2);
          border-color: rgba(0,212,255,0.5);
        }
        .plan-card--highlight {
          border-color: rgba(0,212,255,0.45);
          background: linear-gradient(180deg, rgba(0,212,255,0.08) 0%, rgba(15, 23, 42, 0.8) 100%);
          box-shadow: 0 0 60px rgba(0,212,255,0.15);
        }
        .plan-card__popular-badge {
          position: absolute;
          top: 0; left: 50%;
          transform: translate(-50%, 0);
          background: linear-gradient(135deg, #6C63FF, #00D4FF);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 5px 18px;
          border-radius: 0 0 10px 10px;
          color: white;
          box-shadow: 0 2px 10px rgba(0,212,255,0.3);
        }
        .plan-card__header { display: flex; flex-direction: column; gap: 0.5rem; padding-top: 0.5rem; }
        .plan-card__name {
          font-size: 1.35rem;
          font-weight: 800;
          font-family: 'Space Grotesk', sans-serif;
          color: #F8FAFC;
        }
        .plan-card__desc { font-size: 0.85rem; color: #64748B; }
        .plan-card__price {
          display: flex;
          align-items: baseline;
          gap: 6px;
          margin-top: 0.5rem;
        }
        .plan-card__currency { font-size: 2rem; font-weight: 800; color: #00D4FF; }
        .plan-card__amount {
          font-size: 2.75rem;
          font-weight: 900;
          font-family: 'Space Grotesk', sans-serif;
          line-height: 1;
          background: linear-gradient(135deg, #F8FAFC, #94A3B8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .plan-card__period { font-size: 0.9rem; color: #64748B; }
        .plan-card__billed { font-size: 0.8rem; color: #10B981; font-weight: 600; }
        .plan-card__divider { height: 1px; background: rgba(255,255,255,0.08); margin: 0.5rem 0; }
        .plan-card__features { list-style: none; display: flex; flex-direction: column; gap: 0.75rem; flex: 1; }
        .plan-feature {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.88rem;
        }
        .plan-feature--included { color: #CBD5E1; }
        .plan-feature--excluded { color: #475569; }
        .plan-feature__icon {
          flex-shrink: 0;
          width: 18px; height: 18px;
          border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          font-size: 0.65rem;
          font-weight: 800;
          margin-top: 2px;
        }
        .plan-feature__icon--check { background: rgba(16,185,129,0.2); color: #10B981; }
        .plan-feature__icon--x { background: rgba(100,116,139,0.15); color: #475569; }
        @media (max-width: 1024px) {
          .plans__grid { grid-template-columns: 1fr; max-width: 500px; margin: 0 auto; }
        }
      `}</style>
    </section>
  );
}
