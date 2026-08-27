'use client';
import { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';

export default function SupportPlansSection() {
  const { data } = useSiteData();
  const supportPlans = data.supportPlans || [];
  const [annual, setAnnual] = useState(false);


  return (
    <section id="support" className="section-padding" style={{ background: 'var(--color-bg)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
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

        <div className="plans__grid">
          {supportPlans.map((plan) => (
            <div key={plan.name} className={`plan-card glass-card ${plan.highlight ? 'plan-card--highlight' : ''}`}>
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
                {plan.features.map((f) => (
                  <li key={f} className="plan-feature plan-feature--included">
                    <span className="plan-feature__icon plan-feature__icon--check">✓</span>
                    {f}
                  </li>
                ))}
                {plan.notIncluded.map((f) => (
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
          ))}
        </div>
      </div>

      <style jsx>{`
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
          font-size: 0.65rem;
          font-weight: 700;
          padding: 2px 8px;
          background: rgba(16,185,129,0.15);
          border: 1px solid rgba(16,185,129,0.25);
          border-radius: 999px;
          color: #10B981;
          margin-left: 4px;
        }
        .plans__grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          align-items: start;
        }
        .plan-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          position: relative;
          overflow: hidden;
        }
        .plan-card--highlight {
          border-color: rgba(0,212,255,0.45);
          background: rgba(0,212,255,0.04);
          box-shadow: 0 0 60px rgba(0,212,255,0.12);
        }
        .plan-card__popular-badge {
          position: absolute;
          top: 0; left: 50%;
          transform: translate(-50%, 0);
          background: linear-gradient(135deg, #6C63FF, #00D4FF);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 4px 16px;
          border-radius: 0 0 8px 8px;
          color: white;
        }
        .plan-card__header { display: flex; flex-direction: column; gap: 0.5rem; padding-top: 0.5rem; }
        .plan-card__name {
          font-size: 1.25rem;
          font-weight: 800;
          font-family: 'Space Grotesk', sans-serif;
          color: #F8FAFC;
        }
        .plan-card__desc { font-size: 0.825rem; color: #64748B; }
        .plan-card__price {
          display: flex;
          align-items: baseline;
          gap: 6px;
          margin-top: 0.5rem;
        }
        .plan-card__currency { font-size: 1.75rem; font-weight: 800; color: #00D4FF; }
        .plan-card__amount {
          font-size: 2.5rem;
          font-weight: 900;
          font-family: 'Space Grotesk', sans-serif;
          line-height: 1;
          background: linear-gradient(135deg, #F8FAFC, #94A3B8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .plan-card__period { font-size: 0.875rem; color: #64748B; }
        .plan-card__billed { font-size: 0.75rem; color: #10B981; }
        .plan-card__divider { height: 1px; background: rgba(255,255,255,0.06); margin: 0.5rem 0; }
        .plan-card__features { list-style: none; display: flex; flex-direction: column; gap: 0.625rem; flex: 1; }
        .plan-feature {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 0.825rem;
        }
        .plan-feature--included { color: #94A3B8; }
        .plan-feature--excluded { color: #475569; }
        .plan-feature__icon {
          flex-shrink: 0;
          width: 16px; height: 16px;
          border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          font-size: 0.6rem;
          font-weight: 700;
          margin-top: 2px;
        }
        .plan-feature__icon--check { background: rgba(16,185,129,0.15); color: #10B981; }
        .plan-feature__icon--x { background: rgba(100,116,139,0.1); color: #475569; }
        @media (max-width: 1024px) {
          .plans__grid { grid-template-columns: 1fr; max-width: 480px; margin: 0 auto; }
        }
      `}</style>
    </section>
  );
}
