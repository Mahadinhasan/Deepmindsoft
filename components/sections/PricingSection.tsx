'use client';
import { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';

export default function PricingSection() {
  const { data } = useSiteData();
  const pricingTiers = data.pricingTiers || [];
  const [annual, setAnnual] = useState(false);


  return (
    <section id="pricing" className="section-padding" style={{ background: 'var(--color-bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      <div className="pricing__glow" />
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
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

        <div className="pricing__grid">
          {pricingTiers.map((tier) => (
            <div key={tier.name} className={`pricing-card glass-card ${tier.highlight ? 'pricing-card--highlight' : ''}`}>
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
                {tier.features.map((f) => (
                  <li key={f} className="pricing-feature">
                    <span className="pricing-feature__check">✓</span>
                    {f}
                  </li>
                ))}
                {tier.notIncluded.map((f) => (
                  <li key={f} className="pricing-feature pricing-feature--excluded">
                    <span className="pricing-feature__x">✕</span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={tier.highlight ? 'btn-primary' : 'btn-secondary'}
                style={{ textAlign: 'center' }}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="pricing__note">
          💡 Need a customized quotation in BDT or international currency? <a href="#contact" style={{ color: '#00D4FF' }}>Contact deepmind soft team</a> for a detailed estimate within 24 hours.
        </p>
      </div>

      <style jsx>{`
        .pricing__glow {
          position: absolute;
          top: 0; left: 50%;
          transform: translateX(-50%);
          width: 800px; height: 400px;
          background: radial-gradient(ellipse, rgba(0,212,255,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .price-toggle {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-size: 0.9rem;
          font-weight: 500;
          color: #64748B;
        }
        .toggle-active { color: var(--color-text); }
        .toggle-btn {
          width: 48px; height: 26px;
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
          width: 18px; height: 18px;
          border-radius: 50%;
          background: white;
          transition: transform 0.3s;
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        .toggle-btn.toggled .toggle-knob { transform: translateX(22px); }
        .toggle-save {
          font-size: 0.65rem; font-weight: 700;
          padding: 2px 8px;
          background: rgba(16,185,129,0.15);
          border: 1px solid rgba(16,185,129,0.25);
          border-radius: 999px;
          color: #10B981;
          margin-left: 4px;
        }
        .pricing__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }
        .pricing-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          position: relative;
          overflow: hidden;
        }
        .pricing-card--highlight {
          border-color: rgba(0,212,255,0.45);
          background: rgba(0,212,255,0.05);
          box-shadow: 0 0 80px rgba(0,212,255,0.12);
          transform: scale(1.02);
        }
        .pricing-card__badge {
          display: inline-flex;
          font-size: 0.7rem;
          font-weight: 700;
          padding: 4px 12px;
          background: rgba(0,212,255,0.15);
          border: 1px solid rgba(0,212,255,0.35);
          border-radius: 999px;
          color: #00D4FF;
          align-self: flex-start;
        }
        .pricing-card__header { display: flex; flex-direction: column; gap: 0.5rem; }
        .pricing-card__name { font-size: 1.35rem; font-weight: 800; font-family: 'Space Grotesk', sans-serif; color: #F8FAFC; }
        .pricing-card__desc { font-size: 0.825rem; color: #64748B; line-height: 1.5; }
        .pricing-card__price {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .pricing-card__from { font-size: 0.75rem; color: #64748B; }
        .pricing-card__currency { font-size: 1.75rem; font-weight: 800; color: #00D4FF; }
        .pricing-card__amount {
          font-size: 2.5rem;
          font-weight: 900;
          font-family: 'Space Grotesk', sans-serif;
          line-height: 1;
          background: linear-gradient(135deg, white, #94A3B8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .pricing-card__custom {
          font-size: 1.85rem;
          font-weight: 900;
          font-family: 'Space Grotesk', sans-serif;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .pricing-card__period { font-size: 0.8rem; color: #64748B; }
        .pricing-card__divider { height: 1px; background: rgba(255,255,255,0.06); }
        .pricing-card__features { list-style: none; display: flex; flex-direction: column; gap: 0.625rem; flex: 1; }
        .pricing-feature {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 0.825rem;
          color: #94A3B8;
        }
        .pricing-feature--excluded { color: #475569; }
        .pricing-feature__check {
          width: 16px; height: 16px; flex-shrink: 0;
          border-radius: 50%;
          background: rgba(16,185,129,0.15);
          color: #10B981;
          display: inline-flex; align-items: center; justify-content: center;
          font-size: 0.6rem; font-weight: 700;
          margin-top: 2px;
        }
        .pricing-feature__x {
          width: 16px; height: 16px; flex-shrink: 0;
          border-radius: 50%;
          background: rgba(100,116,139,0.1);
          color: #475569;
          display: inline-flex; align-items: center; justify-content: center;
          font-size: 0.6rem; font-weight: 700;
          margin-top: 2px;
        }
        .pricing__note {
          text-align: center;
          margin-top: 2.5rem;
          font-size: 0.875rem;
          color: #64748B;
        }
        @media (max-width: 1024px) {
          .pricing__grid { grid-template-columns: 1fr; max-width: 480px; margin: 0 auto; }
          .pricing-card--highlight { transform: scale(1); }
        }
      `}</style>
    </section>
  );
}
