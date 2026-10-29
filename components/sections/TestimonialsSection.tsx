'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useSiteData } from '@/lib/DataContext';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import FractureDestruction3D from '@/components/physics/FractureDestruction3D';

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

  const t = testimonials[active] || {
    rating: 5,
    text: 'deepmind soft delivered beyond expectations.',
    avatar: 'MH',
    name: 'Client',
    role: 'Enterprise Partner'
  };

  return (
    <section id="testimonials" className="section-padding test-3d-section" style={{ background: 'var(--color-bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Fracture & Destruction Physics */}
      <FractureDestruction3D opacity={0.65} />

      <div className="test__glow" />
      {/* 3D background shapes */}
      <div className="test__3d-orb test__3d-orb-1" />
      <div className="test__3d-orb test__3d-orb-2" />
      <div className="test__3d-ring" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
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
        </ScrollReveal3D>

        {/* Main 3D Testimonial Stage */}
        <ScrollReveal3D direction="rotate" delay={0.15}>
          <div className="test__main glass-card test__main--3d">
            <div className="test__deco-quotes">“</div>
            {/* Stars */}
            <div className="test__stars">
              {'★'.repeat(t.rating)}
            </div>

            {/* Quote */}
            <p className="test__quote">&ldquo;{t.text}&rdquo;</p>

            {/* Author */}
            <div className="test__author">
              <div className="test__avatar">{t.avatar}</div>
              <div style={{ textAlign: 'left' }}>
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
        </ScrollReveal3D>

        {/* Mini 3D grid */}
        <ScrollReveal3D direction="up" delay={0.25}>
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
        </ScrollReveal3D>
      </div>

      <style jsx>{`
        .test-3d-section {
          perspective: 1200px;
        }
        .test__glow {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 800px; height: 600px;
          background: radial-gradient(ellipse, rgba(108,99,255,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .test__3d-orb {
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }
        .test__3d-orb-1 {
          width: 300px; height: 300px;
          top: -50px; left: -50px;
          background: radial-gradient(circle, rgba(108,99,255,0.08) 0%, transparent 70%);
        }
        .test__3d-orb-2 {
          width: 250px; height: 250px;
          bottom: -50px; right: -50px;
          background: radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%);
        }
        .test__3d-ring {
          position: absolute;
          top: 20%; right: 8%;
          width: 140px; height: 140px;
          border: 1.5px dashed rgba(255,107,157,0.3);
          border-radius: 50%;
          pointer-events: none;
          animation: ringSpin3D 20s linear infinite;
        }
        @keyframes ringSpin3D {
          from { transform: perspective(800px) rotateX(45deg) rotateZ(0deg); }
          to { transform: perspective(800px) rotateX(45deg) rotateZ(360deg); }
        }

        .test__main {
          max-width: 800px;
          margin: 0 auto 3rem;
          padding: 3.5rem 3rem;
          text-align: center;
          position: relative;
          overflow: hidden;
          background: rgba(15, 23, 42, 0.75);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 24px;
        }
        .test__main--3d {
          transform-style: preserve-3d;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s, border-color 0.3s;
        }
        .test__main--3d:hover {
          transform: translateY(-6px) rotateX(3deg) scale(1.01);
          box-shadow: 0 25px 60px rgba(0,0,0,0.5), 0 0 30px rgba(108,99,255,0.2);
          border-color: rgba(108,99,255,0.4);
        }
        .test__deco-quotes {
          position: absolute;
          top: 10px;
          left: 25px;
          font-size: 7rem;
          font-family: serif;
          line-height: 1;
          color: rgba(108,99,255,0.12);
          pointer-events: none;
          user-select: none;
        }
        .test__stars {
          font-size: 1.6rem;
          color: #F59E0B;
          margin-bottom: 1.5rem;
          letter-spacing: 6px;
          text-shadow: 0 0 12px rgba(245,158,11,0.5);
        }
        .test__quote {
          font-size: 1.2rem;
          color: #E2E8F0;
          line-height: 1.85;
          font-style: italic;
          margin-bottom: 2.25rem;
          min-height: 90px;
          position: relative;
          z-index: 1;
        }
        .test__author {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.25rem;
          flex-wrap: wrap;
          position: relative;
          z-index: 1;
        }
        .test__avatar {
          width: 52px; height: 52px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6C63FF, #00D4FF);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.9rem; font-weight: 800; color: white;
          flex-shrink: 0;
          box-shadow: 0 0 16px rgba(0,212,255,0.4);
        }
        .test__name { font-weight: 700; font-size: 1rem; font-family: 'Space Grotesk', sans-serif; color: #F8FAFC; }
        .test__role { font-size: 0.85rem; color: #64748B; }
        .test__verified {
          font-size: 0.72rem;
          font-weight: 700;
          padding: 5px 14px;
          background: rgba(16,185,129,0.12);
          border: 1px solid rgba(16,185,129,0.3);
          border-radius: 999px;
          color: #10B981;
          margin-left: auto;
          box-shadow: 0 0 12px rgba(16,185,129,0.15);
        }
        .test__progress-bar {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 3px;
          background: rgba(255,255,255,0.06);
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
          gap: 1rem;
          max-width: 800px;
          margin: 0 auto;
          perspective: 800px;
        }
        .test__mini-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 1.1rem 0.5rem;
          border-radius: 14px;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.08);
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .test__mini-card.active {
          background: rgba(108,99,255,0.18);
          border-color: rgba(0,212,255,0.5);
          box-shadow: 0 0 20px rgba(0,212,255,0.25);
          transform: translateY(-4px) scale(1.05);
        }
        .test__mini-card:hover:not(.active) {
          background: rgba(255,255,255,0.06);
          border-color: rgba(255,255,255,0.15);
          transform: translateY(-2px);
        }
        .test__mini-avatar {
          width: 40px; height: 40px;
          border-radius: 50%;
          background: rgba(255,255,255,0.08);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.75rem; font-weight: 700; color: white;
          transition: transform 0.25s ease;
        }
        .test__mini-card:hover .test__mini-avatar {
          transform: scale(1.1);
        }
        .test__mini-name { font-size: 0.72rem; font-weight: 700; color: #CBD5E1; text-align: center; }
        .test__mini-role { font-size: 0.62rem; color: #64748B; text-align: center; }
        @media (max-width: 768px) {
          .test__mini-grid { grid-template-columns: repeat(3, 1fr); }
          .test__verified { margin-left: 0; }
          .test__main { padding: 2.5rem 1.5rem; }
        }
      `}</style>
    </section>
  );
}
