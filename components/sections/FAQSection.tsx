'use client';
import { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';
import ScrollReveal3D from '@/components/ScrollReveal3D';
import RagdollPhysics3D from '@/components/physics/RagdollPhysics3D';

export default function FAQSection() {
  const { data } = useSiteData();
  const faqs = data.faqs || [];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding faq-3d-section" style={{ background: 'var(--color-bg)', position: 'relative', overflow: 'hidden' }}>
      {/* 3D Ragdoll Kinematics Physics */}
      <RagdollPhysics3D opacity={0.65} />

      {/* 3D background decorations */}
      <div className="faq__3d-shape faq__3d-shape-1" />
      <div className="faq__3d-shape faq__3d-shape-2" />
      <div className="faq__glow" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <ScrollReveal3D direction="zoom" delay={0}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="section-badge" style={{ display: 'inline-flex' }}>Got Questions?</div>
            <h2 className="section-title">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Everything you need to know before starting your project. Can't find your answer?{' '}
              <a href="#contact" style={{ color: '#00D4FF' }}>Ask us directly.</a>
            </p>
          </div>
        </ScrollReveal3D>

        <div className="faq__list">
          {faqs.map((faq: any, i: number) => (
            <ScrollReveal3D key={i} direction="up" delay={0.06 * i}>
              <div
                className={`faq__item glass-card faq__item--3d ${openIndex === i ? 'faq__item--open' : ''}`}
              >
                <button
                  id={`faq-item-${i}`}
                  className="faq__question"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  aria-expanded={openIndex === i}
                >
                  <span className="faq__q-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="faq__q-text">{faq.q}</span>
                  <span className={`faq__chevron ${openIndex === i ? 'faq__chevron--open' : ''}`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="m6 9 6 6 6-6"/>
                    </svg>
                  </span>
                </button>

                <div className={`faq__answer ${openIndex === i ? 'faq__answer--open' : ''}`}>
                  <div className="faq__answer-inner">
                    {faq.a}
                  </div>
                </div>
              </div>
            </ScrollReveal3D>
          ))}
        </div>
      </div>

      <style jsx>{`
        .faq-3d-section {
          perspective: 1200px;
        }
        .faq__glow {
          position: absolute;
          top: 30%; left: 50%;
          transform: translate(-50%, -50%);
          width: 800px; height: 500px;
          background: radial-gradient(ellipse, rgba(108,99,255,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .faq__3d-shape {
          position: absolute;
          border-radius: 16px;
          pointer-events: none;
        }
        .faq__3d-shape-1 {
          width: 90px; height: 90px;
          top: 15%; right: 4%;
          border: 1.5px solid rgba(0,212,255,0.25);
          background: linear-gradient(135deg, rgba(0,212,255,0.06), transparent);
          animation: faqSpin3D 20s linear infinite;
        }
        .faq__3d-shape-2 {
          width: 70px; height: 70px;
          bottom: 15%; left: 4%;
          border: 1.5px dashed rgba(108,99,255,0.25);
          animation: faqSpin3D 15s linear infinite reverse;
        }
        @keyframes faqSpin3D {
          from { transform: perspective(800px) rotateX(0deg) rotateY(0deg); }
          to { transform: perspective(800px) rotateX(360deg) rotateY(360deg); }
        }

        .faq__list {
          max-width: 860px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          perspective: 1000px;
        }
        .faq__item {
          overflow: hidden;
          background: rgba(15, 23, 42, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
        }
        .faq__item--3d {
          transform-style: preserve-3d;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s, border-color 0.25s;
        }
        .faq__item--3d:hover {
          transform: translateY(-3px) scale(1.01);
          border-color: rgba(0,212,255,0.4);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3), 0 0 15px rgba(0,212,255,0.1);
        }
        .faq__item--open {
          border-color: rgba(0,212,255,0.45);
          background: rgba(15, 23, 42, 0.85);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }
        .faq__question {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          width: 100%;
          padding: 1.35rem 1.75rem;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
        }
        .faq__q-num {
          font-size: 0.75rem;
          font-weight: 800;
          color: #00D4FF;
          flex-shrink: 0;
          font-family: 'Space Grotesk', sans-serif;
          letter-spacing: 0.05em;
        }
        .faq__q-text {
          flex: 1;
          font-size: 1.05rem;
          font-weight: 700;
          color: #F8FAFC;
          line-height: 1.45;
          font-family: 'Space Grotesk', sans-serif;
        }
        .faq__chevron {
          flex-shrink: 0;
          color: #64748B;
          transition: transform 0.3s ease, color 0.3s;
        }
        .faq__chevron--open {
          transform: rotate(180deg);
          color: #00D4FF;
        }
        .faq__answer {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease;
        }
        .faq__answer--open {
          max-height: 500px;
        }
        .faq__answer-inner {
          padding: 0 1.75rem 1.75rem 3.75rem;
          font-size: 0.95rem;
          color: #94A3B8;
          line-height: 1.8;
        }
      `}</style>
    </section>
  );
}
