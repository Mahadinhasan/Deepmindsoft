'use client';
import { useState } from 'react';
import { useSiteData } from '@/lib/DataContext';

export default function FAQSection() {
  const { data } = useSiteData();
  const faqs = data.faqs || [];
  const [openIndex, setOpenIndex] = useState<number | null>(0);


  return (
    <section id="faq" className="section-padding" style={{ background: 'var(--color-bg)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge" style={{ display: 'inline-flex' }}>Got Questions?</div>
          <h2 className="section-title">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Everything you need to know before starting your project. Can't find your answer?{' '}
            <a href="#contact" style={{ color: '#8B83FF' }}>Ask us directly.</a>
          </p>
        </div>

        <div className="faq__list">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`faq__item glass-card ${openIndex === i ? 'faq__item--open' : ''}`}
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
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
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
          ))}
        </div>
      </div>

      <style jsx>{`
        .faq__list {
          max-width: 840px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .faq__item {
          overflow: hidden;
          transition: border-color 0.25s;
        }
        .faq__item--open {
          border-color: rgba(108,99,255,0.3);
          background: rgba(108,99,255,0.04);
        }
        .faq__question {
          display: flex;
          align-items: center;
          gap: 1rem;
          width: 100%;
          padding: 1.25rem 1.5rem;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
        }
        .faq__q-num {
          font-size: 0.7rem;
          font-weight: 700;
          color: rgba(108,99,255,0.6);
          flex-shrink: 0;
          font-family: 'Space Grotesk', sans-serif;
        }
        .faq__q-text {
          flex: 1;
          font-size: 0.95rem;
          font-weight: 600;
          color: #E2E8F0;
          line-height: 1.4;
        }
        .faq__chevron {
          flex-shrink: 0;
          color: #64748B;
          transition: transform 0.3s ease, color 0.3s;
        }
        .faq__chevron--open {
          transform: rotate(180deg);
          color: #8B83FF;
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
          padding: 0 1.5rem 1.5rem 3.5rem;
          font-size: 0.9rem;
          color: #94A3B8;
          line-height: 1.75;
        }
      `}</style>
    </section>
  );
}
