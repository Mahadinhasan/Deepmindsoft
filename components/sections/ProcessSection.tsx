'use client';
import { useSiteData } from '@/lib/DataContext';

const iconMap: Record<string, string> = {
  Search: '🔍', BarChart3: '📊', Palette: '🎨', Code2: '💻',
  CheckCircle: '✅', Rocket: '🚀', Headphones: '🎧',
};

export default function ProcessSection() {
  const { data } = useSiteData();
  const processSteps = data.processSteps || [];
  return (
    <section id="process" className="section-padding" style={{ background: 'var(--color-bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      <div className="process__glow-left" />
      <div className="process__glow-right" />
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <div className="section-badge" style={{ display: 'inline-flex' }}>How We Work</div>
          <h2 className="section-title">
            Our 7-Step{' '}
            <span className="gradient-text">Development Process</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A battle-tested methodology refined over 500+ projects. Predictable, transparent, and designed to deliver on time, every time.
          </p>
        </div>

        <div className="process__timeline">
          {processSteps.map((step, i) => (
            <div key={step.step} className={`process__step ${i % 2 === 0 ? 'step--left' : 'step--right'}`}>
              {/* Line */}
              <div className="process__line" />

              {/* Node */}
              <div className="process__node">
                <div className="process__node-inner">
                  <span className="process__node-icon">{iconMap[step.icon]}</span>
                </div>
                <div className="process__node-number">{String(step.step).padStart(2, '0')}</div>
              </div>

              {/* Card */}
              <div className="process__card glass-card">
                <div className="process__card-step">Step {step.step}</div>
                <h3 className="process__card-title">{step.title}</h3>
                <p className="process__card-desc">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .process__glow-left {
          position: absolute; top: 50%; left: 0;
          width: 300px; height: 600px;
          background: radial-gradient(ellipse, rgba(108,99,255,0.08) 0%, transparent 70%);
          transform: translateY(-50%);
          pointer-events: none;
        }
        .process__glow-right {
          position: absolute; top: 30%; right: 0;
          width: 300px; height: 400px;
          background: radial-gradient(ellipse, rgba(0,212,255,0.06) 0%, transparent 70%);
          transform: translateY(-50%);
          pointer-events: none;
        }
        .process__timeline {
          display: flex;
          flex-direction: column;
          gap: 0;
          position: relative;
        }
        .process__timeline::before {
          content: '';
          position: absolute;
          left: 50%;
          top: 0; bottom: 0;
          width: 1px;
          background: linear-gradient(to bottom, transparent, rgba(108,99,255,0.4), rgba(0,212,255,0.4), transparent);
          transform: translateX(-50%);
        }
        .process__step {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 2rem;
          padding: 1.5rem 0;
          position: relative;
        }
        .step--left .process__card { grid-column: 1; order: -1; text-align: right; }
        .step--left .process__node { grid-column: 2; }
        .step--left .process__line { grid-column: 3; }
        .step--right .process__card { grid-column: 3; }
        .step--right .process__node { grid-column: 2; }
        .step--right .process__line { grid-column: 1; }
        .process__line { height: 1px; }
        .process__node {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          position: relative;
          z-index: 1;
        }
        .process__node-inner {
          width: 56px; height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(108,99,255,0.2), rgba(0,212,255,0.2));
          border: 2px solid rgba(108,99,255,0.4);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.25rem;
          position: relative;
        }
        .process__node-inner::before {
          content: '';
          position: absolute;
          inset: -6px;
          border-radius: 50%;
          border: 1px solid rgba(108,99,255,0.15);
        }
        .process__node-number {
          font-size: 0.65rem;
          font-weight: 700;
          color: #6C63FF;
          letter-spacing: 0.05em;
        }
        .process__card {
          padding: 1.5rem;
          max-width: 380px;
        }
        .step--left .process__card { margin-left: auto; }
        .process__card-step {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(108,99,255,0.7);
          margin-bottom: 0.5rem;
        }
        .process__card-title {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 0.625rem;
          font-family: 'Space Grotesk', sans-serif;
        }
        .process__card-desc {
          font-size: 0.85rem;
          color: #64748B;
          line-height: 1.65;
        }
        @media (max-width: 768px) {
          .process__timeline::before { display: none; }
          .process__step { grid-template-columns: 1fr; gap: 1rem; }
          .process__line { display: none; }
          .step--left .process__card,
          .step--right .process__card { grid-column: 1; text-align: left; order: 1; max-width: 100%; margin-left: 0; }
          .step--left .process__node,
          .step--right .process__node { grid-column: 1; grid-row: 1; flex-direction: row; justify-content: flex-start; }
        }
      `}</style>
    </section>
  );
}
