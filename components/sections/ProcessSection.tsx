'use client';
import { useSiteData } from '@/lib/DataContext';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import ElectromagneticWaves3D from '@/components/physics/ElectromagneticWaves3D';

const iconMap: Record<string, string> = {
  Search: '🔍', BarChart3: '📊', Palette: '🎨', Code2: '💻',
  CheckCircle: '✅', Rocket: '🚀', Headphones: '🎧',
};

export default function ProcessSection() {
  const { data } = useSiteData();
  const processSteps = data.processSteps || [];

  return (
    <section id="process" className="section-padding process-3d-section" style={{ background: 'var(--color-bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      <div className="process__glow-left" />
      <div className="process__glow-right" />
      
      {/* 3D Electromagnetic Wave Physics Simulation */}
      <ElectromagneticWaves3D opacity={0.45} />

      {/* 3D Background Geometries */}
      <div className="process__3d-shape process__3d-shape-1" />
      <div className="process__3d-shape process__3d-shape-2" />
      <div className="process__3d-shape process__3d-shape-3" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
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
        </ScrollReveal3D>

        <div className="process__timeline">
          {processSteps.map((step, i) => (
            <div key={step.step} className={`process__step ${i % 2 === 0 ? 'step--left' : 'step--right'}`}>
              {/* Line */}
              <div className="process__line" />

              {/* 3D Node */}
              <div className="process__node">
                <div className="process__node-orb">
                  <div className="process__node-ring" />
                  <div className="process__node-inner">
                    <span className="process__node-icon">{iconMap[step.icon]}</span>
                  </div>
                </div>
                <div className="process__node-number">{String(step.step).padStart(2, '0')}</div>
              </div>

              {/* 3D Animated Card */}
              <div className="process__card-wrapper">
                <ScrollReveal3D direction={i % 2 === 0 ? 'left' : 'right'} delay={0.15}>
                  <div className="process__card glass-card process__card--3d">
                    <div className="process__card-glow" />
                    <div className="process__card-step">Step {step.step}</div>
                    <h3 className="process__card-title">{step.title}</h3>
                    <p className="process__card-desc">{step.description}</p>
                    <div className="process__card-bar" />
                  </div>
                </ScrollReveal3D>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .process-3d-section {
          perspective: 1200px;
        }
        .process__glow-left {
          position: absolute; top: 40%; left: -100px;
          width: 500px; height: 700px;
          background: radial-gradient(ellipse, rgba(108,99,255,0.12) 0%, transparent 70%);
          transform: translateY(-50%);
          pointer-events: none;
        }
        .process__glow-right {
          position: absolute; top: 20%; right: -100px;
          width: 500px; height: 600px;
          background: radial-gradient(ellipse, rgba(0,212,255,0.1) 0%, transparent 70%);
          transform: translateY(-50%);
          pointer-events: none;
        }

        /* 3D Geometric Floating Shapes */
        .process__3d-shape {
          position: absolute;
          pointer-events: none;
          transform-style: preserve-3d;
        }
        .process__3d-shape-1 {
          width: 110px;
          height: 110px;
          top: 15%;
          left: 5%;
          border: 2px dashed rgba(108,99,255,0.3);
          border-radius: 20px;
          background: linear-gradient(135deg, rgba(108,99,255,0.06), rgba(0,212,255,0.03));
          animation: shapeRotate3D 22s linear infinite;
        }
        .process__3d-shape-2 {
          width: 80px;
          height: 80px;
          bottom: 25%;
          right: 5%;
          border: 2px solid rgba(0,212,255,0.3);
          transform: rotate(45deg);
          background: linear-gradient(135deg, rgba(0,212,255,0.08), rgba(255,107,157,0.04));
          animation: shapeRotate3D 16s linear infinite reverse;
        }
        .process__3d-shape-3 {
          width: 60px;
          height: 60px;
          top: 60%;
          left: 8%;
          border-radius: 50%;
          border: 2px dotted rgba(255,107,157,0.35);
          animation: shapeRotate3D 12s linear infinite;
        }
        @keyframes shapeRotate3D {
          from { transform: perspective(800px) rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          to { transform: perspective(800px) rotateX(360deg) rotateY(360deg) rotateZ(180deg); }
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
          width: 2px;
          background: linear-gradient(to bottom, transparent, rgba(108,99,255,0.6), rgba(0,212,255,0.6), transparent);
          transform: translateX(-50%);
          box-shadow: 0 0 15px rgba(108,99,255,0.4);
        }
        .process__step {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 2.5rem;
          padding: 2rem 0;
          position: relative;
        }
        .step--left .process__card-wrapper { grid-column: 1; order: -1; text-align: right; }
        .step--left .process__node { grid-column: 2; }
        .step--left .process__line { grid-column: 3; }
        .step--right .process__card-wrapper { grid-column: 3; }
        .step--right .process__node { grid-column: 2; }
        .step--right .process__line { grid-column: 1; }
        .process__line { height: 1px; }

        /* 3D Node */
        .process__node {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          position: relative;
          z-index: 2;
        }
        .process__node-orb {
          position: relative;
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          transform-style: preserve-3d;
        }
        .process__node-ring {
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px dashed rgba(0,212,255,0.5);
          animation: spinRing3D 8s linear infinite;
        }
        @keyframes spinRing3D {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .process__node-inner {
          width: 56px; height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(108,99,255,0.35), rgba(0,212,255,0.25));
          border: 2px solid rgba(0,212,255,0.5);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.35rem;
          box-shadow: 0 0 25px rgba(108,99,255,0.4), inset 0 0 15px rgba(0,212,255,0.3);
          transition: transform 0.3s;
        }
        .process__node:hover .process__node-inner {
          transform: scale(1.15) rotate(10deg);
        }
        .process__node-number {
          font-size: 0.7rem;
          font-weight: 800;
          color: #00D4FF;
          letter-spacing: 0.1em;
          text-shadow: 0 0 8px rgba(0,212,255,0.6);
        }

        /* 3D Process Card */
        .process__card-wrapper {
          width: 100%;
        }
        .process__card {
          padding: 1.75rem;
          max-width: 420px;
          position: relative;
          overflow: hidden;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
        }
        .step--left .process__card { margin-left: auto; }
        .process__card--3d {
          transform-style: preserve-3d;
          transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s, border-color 0.3s;
        }
        .step--left .process__card--3d:hover {
          transform: translateY(-8px) rotateX(4deg) rotateY(6deg) scale(1.02);
          box-shadow: 0 20px 45px rgba(108,99,255,0.25), 0 0 20px rgba(0,212,255,0.15);
          border-color: rgba(108,99,255,0.5);
        }
        .step--right .process__card--3d:hover {
          transform: translateY(-8px) rotateX(4deg) rotateY(-6deg) scale(1.02);
          box-shadow: 0 20px 45px rgba(0,212,255,0.25), 0 0 20px rgba(108,99,255,0.15);
          border-color: rgba(0,212,255,0.5);
        }
        .process__card-glow {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #6C63FF, #00D4FF, transparent);
          opacity: 0.7;
        }
        .process__card-step {
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #00D4FF;
          margin-bottom: 0.5rem;
        }
        .process__card-title {
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 0.75rem;
          font-family: 'Space Grotesk', sans-serif;
          color: #F8FAFC;
        }
        .process__card-desc {
          font-size: 0.88rem;
          color: #94A3B8;
          line-height: 1.7;
        }
        .process__card-bar {
          margin-top: 1.25rem;
          height: 2px;
          width: 40px;
          background: linear-gradient(90deg, #6C63FF, #00D4FF);
          border-radius: 2px;
          transition: width 0.3s ease;
        }
        .step--left .process__card-bar { margin-left: auto; }
        .process__card--3d:hover .process__card-bar {
          width: 80px;
        }

        @media (max-width: 768px) {
          .process__timeline::before { display: none; }
          .process__step { grid-template-columns: 1fr; gap: 1rem; }
          .process__line { display: none; }
          .step--left .process__card-wrapper,
          .step--right .process__card-wrapper { grid-column: 1; text-align: left; order: 1; max-width: 100%; margin-left: 0; }
          .step--left .process__card { margin-left: 0; }
          .step--left .process__card-bar { margin-left: 0; }
          .step--left .process__node,
          .step--right .process__node { grid-column: 1; grid-row: 1; flex-direction: row; justify-content: flex-start; }
        }
      `}</style>
    </section>
  );
}
