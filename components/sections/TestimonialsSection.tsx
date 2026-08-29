'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useSiteData } from '@/lib/DataContext';

export default function TestimonialsSection() {
  const { data } = useSiteData();
  const testimonials = data.testimonials || [];
  const [active, setActive] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAuto = useCallback(() => {
    if (testimonials.length === 0) return;
    intervalRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  }, [testimonials.length]);

  useEffect(() => {
    startAuto();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [startAuto]);


  const handleSelect = (i: number) => {
    setActive(i);
    if (intervalRef.current) clearInterval(intervalRef.current);
    startAuto();
  };

  const t = testimonials[active];

  return (
    <section id="testimonials" className="section-padding" style={{ background: 'var(--color-bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      <div className="test__glow" />
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge" style={{ display: 'inline-flex' }}>Client Love</div>
          <h2 className="section-title">
            What Our Clients{' '}
            <span className="gradient-text">Say About Us</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Don&apos;t take our word for it. Here&apos;s what 200+ clients across 32 countries say about working with deepmind soft.
          </p>
        </div>

        {/* Main testimonial */}
        <div className="test__main glass-card">
          {/* Stars */}
          <div className="test__stars">
            {'★'.repeat(t.rating)}
          </div>

          {/* Quote */}
          <p className="test__quote">"{t.text}"</p>

          {/* Author */}
          <div className="test__author">
            <div className="test__avatar">{t.avatar}</div>
            <div>
              <div className="test__name">{t.name}</div>
              <div className="test__role">{t.role}</div>
            </div>
            <div className="test__verified">✓ Verified Client</div>
          </div>

          {/* Progress bar */}
          <div className="test__progress-bar">
            <div className="test__progress-fill" key={active} />
          </div>
        </div>

        {/* Mini grid */}
        <div className="test__mini-grid">
          {testimonials.map((client, i) => (
            <button
              key={client.id}
              id={`testimonial-select-${i}`}
              className={`test__mini-card ${i === active ? 'active' : ''}`}
              onClick={() => handleSelect(i)}
            >
              <div className="test__mini-avatar" style={{ background: i === active ? 'linear-gradient(135deg, #6C63FF, #00D4FF)' : undefined }}>
                {client.avatar}
              </div>
              <div className="test__mini-info">
                <div className="test__mini-name">{client.name}</div>
                <div className="test__mini-role">{client.role.split(',')[0]}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <style jsx>{`
        .test__glow {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 700px; height: 500px;
          background: radial-gradient(ellipse, rgba(108,99,255,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .test__main {
          max-width: 780px;
          margin: 0 auto 2.5rem;
          padding: 3rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .test__stars {
          font-size: 1.5rem;
          color: #F59E0B;
          margin-bottom: 1.5rem;
          letter-spacing: 4px;
        }
        .test__quote {
          font-size: 1.125rem;
          color: #CBD5E1;
          line-height: 1.8;
          font-style: italic;
          margin-bottom: 2rem;
          min-height: 90px;
        }
        .test__author {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .test__avatar {
          width: 48px; height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6C63FF, #00D4FF);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.8rem; font-weight: 700; color: white;
          flex-shrink: 0;
        }
        .test__name { font-weight: 700; font-size: 0.95rem; font-family: 'Space Grotesk', sans-serif; }
        .test__role { font-size: 0.8rem; color: #64748B; }
        .test__verified {
          font-size: 0.7rem;
          font-weight: 600;
          padding: 4px 12px;
          background: rgba(16,185,129,0.1);
          border: 1px solid rgba(16,185,129,0.2);
          border-radius: 999px;
          color: #10B981;
          margin-left: auto;
        }
        .test__progress-bar {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: rgba(255,255,255,0.05);
        }
        .test__progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #6C63FF, #00D4FF);
          animation: progress 5s linear forwards;
        }
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        .test__mini-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 0.75rem;
          max-width: 780px;
          margin: 0 auto;
        }
        .test__mini-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          padding: 1rem 0.5rem;
          border-radius: 12px;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.06);
          cursor: pointer;
          transition: all 0.2s;
        }
        .test__mini-card.active {
          background: rgba(108,99,255,0.1);
          border-color: rgba(108,99,255,0.3);
        }
        .test__mini-card:hover:not(.active) {
          background: rgba(255,255,255,0.04);
          border-color: rgba(255,255,255,0.1);
        }
        .test__mini-avatar {
          width: 36px; height: 36px;
          border-radius: 50%;
          background: rgba(255,255,255,0.07);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.65rem; font-weight: 700; color: white;
        }
        .test__mini-name { font-size: 0.65rem; font-weight: 700; color: #CBD5E1; text-align: center; }
        .test__mini-role { font-size: 0.6rem; color: #475569; text-align: center; }
        @media (max-width: 768px) {
          .test__mini-grid { grid-template-columns: repeat(3, 1fr); }
          .test__verified { margin-left: 0; }
          .test__main { padding: 2rem 1.5rem; }
        }
      `}</style>
    </section>
  );
}
