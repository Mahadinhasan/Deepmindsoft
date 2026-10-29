'use client';
import { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import SpringElasticPhysics3D from '@/components/physics/SpringElasticPhysics3D';

export default function PricingSection() {
  const { data } = useSiteData();
  const pricingTiers = data.pricingTiers || [];
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="section-padding pricing-3d-section" style={{ background: 'var(--color-bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Spring & Elastic Physics */}
      <SpringElasticPhysics3D opacity={0.65} />

      <div className="pricing__glow" />
      {/* 3D background elements */}
      <div className="pricing__3d-ring pricing__3d-ring-1" />
      <div className="pricing__3d-ring pricing__3d-ring-2" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div className="section-badge" style={{ display: 'inline-flex' }}>Transparent Pricing (BDT)</div>
            <h2 className="section-title">
              Project <span className="gradient-text">Investment Tiers</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto 2rem' }}>
              Clear, milestone-based pricing in Bangladeshi Taka (৳). All projects include complete IP ownership, source code handover, and 90-day warranty.
            </p>

            <div className="price-toggle">
              <span className={!annual ? 'toggle-active' : ''}>Fixed Project</span>
              <button
                id="pricing-billing-toggle"
                className={`toggle-btn ${annual ? 'toggled' : ''}`}
                onClick={() => setAnnual((v) => !v)}
                aria-label="Toggle pricing period"
              >
                <span className="toggle-knob" />
              </button>
              <span className={annual ? 'toggle-active' : ''}>
                Monthly Retainer Pod
                <span className="toggle-save">Save 20%</span>
              </span>
            </div>
          </div>
        </ScrollReveal3D>

        <div className="pricing__grid">
          {pricingTiers.map((tier: any, i: number) => (
            <ScrollReveal3D key={tier.name} direction={i === 0 ? 'left' : i === 1 ? 'up' : 'right'} delay={0.1 * i}>
              <div className={`pricing-card glass-card pricing-card--3d ${tier.highlight ? 'pricing-card--highlight' : ''}`}>
                {tier.highlight && (
                  <div className="pricing-card__badge">⭐ Most Popular Choice</div>
                )}
                <div className="pricing-card__header">
                  <h3 className="pricing-card__name">{tier.name}</h3>
                  <p className="pricing-card__desc">{tier.description}</p>
                </div>

                <div className="pricing-card__price">
                  {tier.monthlyPrice === null ? (
                    <div className="pricing-card__custom">Custom Quote</div>
                  ) : (
                    <>
                      <span className="pricing-card__from">Starting from</span>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                        <span className="pricing-card__currency">{tier.currency}</span>
                        <span className="pricing-card__amount">
                          {(annual ? tier.annualPrice : tier.monthlyPrice)?.toLocaleString()}
                        </span>
                      </div>
                      <span className="pricing-card__period">{annual ? 'per month retainer' : 'per complete project'}</span>
                    </>
                  )}
                </div>

                <div className="pricing-card__divider" />

                <ul className="pricing-card__features">
                  {tier.features.map((f: string) => (
                    <li key={f} className="pricing-feature">
                      <span className="pricing-feature__check">✓</span>
                      {f}
                    </li>
                  ))}
                  {tier.notIncluded.map((f: string) => (
                    <li key={f} className="pricing-feature pricing-feature--excluded">
                      <span className="pricing-feature__x">✕</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={tier.highlight ? 'btn-primary' : 'btn-secondary'}
                  style={{ textAlign: 'center', marginTop: 'auto' }}
                >
                  {tier.cta}
                </a>
              </div>
            </ScrollReveal3D>
          ))}
        </div>

        <p className="pricing__note">
          💡 Need a customized quotation in BDT or international currency? <a href="#contact" style={{ color: '#00D4FF' }}>Contact deepmind soft team</a> for a detailed estimate within 24 hours.
        </p>
      </div>

      <style jsx>{`
        .pricing-3d-section {
          perspective: 1200px;
        }
        .pricing__glow {
          position: absolute;
          top: 0; left: 50%;
          transform: translateX(-50%);
          width: 800px; height: 500px;
          background: radial-gradient(ellipse, rgba(0,212,255,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .pricing__3d-ring {
          position: absolute;
          border-radius: 50%;
          border: 1.5px dashed rgba(108,99,255,0.25);
          pointer-events: none;
        }
        .pricing__3d-ring-1 {
          width: 260px; height: 260px;
          top: 10%; left: -60px;
          animation: pricingSpin3D 24s linear infinite;
        }
        .pricing__3d-ring-2 {
          width: 200px; height: 200px;
          bottom: 15%; right: -50px;
          border-color: rgba(0,212,255,0.25);
          animation: pricingSpin3D 18s linear infinite reverse;
        }
        @keyframes pricingSpin3D {
          from { transform: perspective(800px) rotateX(60deg) rotateZ(0deg); }
          to { transform: perspective(800px) rotateX(60deg) rotateZ(360deg); }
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
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        }
        .toggle-btn.toggled .toggle-knob { transform: translateX(24px); }
        .toggle-save {
          font-size: 0.7rem; font-weight: 700;
          padding: 3px 10px;
          background: rgba(16,185,129,0.15);
          border: 1px solid rgba(16,185,129,0.3);
          border-radius: 999px;
          color: #10B981;
          margin-left: 6px;
        }
        .pricing__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          perspective: 1000px;
        }
        .pricing-card {
          padding: 2.25rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          position: relative;
          overflow: hidden;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 22px;
          height: 100%;
        }
        .pricing-card--3d {
          transform-style: preserve-3d;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s, border-color 0.3s;
        }
        .pricing-card--3d:hover {
          transform: translateY(-10px) rotateX(6deg) scale(1.02);
          box-shadow: 0 25px 60px rgba(0,0,0,0.5), 0 0 30px rgba(0,212,255,0.2);
          border-color: rgba(0,212,255,0.5);
        }
        .pricing-card--highlight {
          border-color: rgba(0,212,255,0.45);
          background: linear-gradient(180deg, rgba(0,212,255,0.08) 0%, rgba(15, 23, 42, 0.8) 100%);
          box-shadow: 0 0 80px rgba(0,212,255,0.15);
        }
        .pricing-card__badge {
          display: inline-flex;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 5px 14px;
          background: rgba(0,212,255,0.2);
          border: 1px solid rgba(0,212,255,0.45);
          border-radius: 999px;
          color: #00D4FF;
          align-self: flex-start;
          box-shadow: 0 0 15px rgba(0,212,255,0.3);
        }
        .pricing-card__header { display: flex; flex-direction: column; gap: 0.5rem; }
        .pricing-card__name { font-size: 1.45rem; font-weight: 800; font-family: 'Space Grotesk', sans-serif; color: #F8FAFC; }
        .pricing-card__desc { font-size: 0.85rem; color: #94A3B8; line-height: 1.6; }
        .pricing-card__price {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .pricing-card__from { font-size: 0.8rem; color: #64748B; font-weight: 600; }
        .pricing-card__currency { font-size: 2rem; font-weight: 800; color: #00D4FF; }
        .pricing-card__amount {
          font-size: 2.75rem;
          font-weight: 900;
          font-family: 'Space Grotesk', sans-serif;
          line-height: 1;
          background: linear-gradient(135deg, white, #94A3B8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .pricing-card__custom {
          font-size: 2rem;
          font-weight: 900;
          font-family: 'Space Grotesk', sans-serif;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .pricing-card__period { font-size: 0.82rem; color: #64748B; }
        .pricing-card__divider { height: 1px; background: rgba(255,255,255,0.08); }
        .pricing-card__features { list-style: none; display: flex; flex-direction: column; gap: 0.75rem; flex: 1; }
        .pricing-feature {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.88rem;
          color: #CBD5E1;
        }
        .pricing-feature--excluded { color: #475569; }
        .pricing-feature__check {
          width: 18px; height: 18px; flex-shrink: 0;
          border-radius: 50%;
          background: rgba(16,185,129,0.2);
          color: #10B981;
          display: inline-flex; align-items: center; justify-content: center;
          font-size: 0.65rem; font-weight: 800;
          margin-top: 2px;
        }
        .pricing-feature__x {
          width: 18px; height: 18px; flex-shrink: 0;
          border-radius: 50%;
          background: rgba(100,116,139,0.15);
          color: #475569;
          display: inline-flex; align-items: center; justify-content: center;
          font-size: 0.65rem; font-weight: 800;
          margin-top: 2px;
        }
        .pricing__note {
          text-align: center;
          margin-top: 3rem;
          font-size: 0.9rem;
          color: #64748B;
        }
        @media (max-width: 1024px) {
          .pricing__grid { grid-template-columns: 1fr; max-width: 500px; margin: 0 auto; }
          .pricing-card--highlight { transform: scale(1); }
        }
      `}</style>
    </section>
  );
}
