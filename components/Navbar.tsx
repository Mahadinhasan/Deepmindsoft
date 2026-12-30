'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Team', href: '#team' },
  { label: 'Careers', href: '#careers' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [theme, setTheme] = useState<'dark' | 'light'>('light');

  // Always default to light mode unless the user explicitly switches to dark mode
  useEffect(() => {
    const saved = localStorage.getItem('deepmind_theme_v2') as 'dark' | 'light' | null;
    const initialTheme = saved === 'dark' ? 'dark' : 'light';
    setTheme(initialTheme);
    document.documentElement.setAttribute('data-theme', initialTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('deepmind_theme_v2', nextTheme);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on screen resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${mobileOpen ? 'navbar--open' : ''}`}>
      <div className="container navbar__inner">
        <a href="#hero" className="navbar__logo" onClick={() => setMobileOpen(false)}>
          <div className="navbar__logo-img-wrap">
            <Image
              src="/logo.png"
              alt="deepmind soft logo"
              width={38}
              height={38}
              className="navbar__logo-img"
              priority
            />
          </div>
          <div className="navbar__logo-text-group">
            <span className="navbar__logo-text">
              Deepmind <span className="gradient-text">Soft</span>
            </span>
            <span className="navbar__logo-sub">Technology You Can Trust</span>
          </div>
        </a>

        <nav className="navbar__links">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`navbar__link ${activeSection === link.href.slice(1) ? 'navbar__link--active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          {/* Dark / Light Mode Toggle Button */}
          <button
            id="theme-toggle-btn"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
          >
            <span className="theme-icon">{theme === 'dark' ? '☀️' : '🌙'}</span>
            <span className="theme-label">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <a href="#contact" className="btn-primary navbar__cta">Get a Free Quote</a>

          {/* Mobile Hamburger Toggle Button */}
          <button
            id="mobile-menu-btn"
            className={`navbar__hamburger ${mobileOpen ? 'is-active' : ''}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <span className="hamburger-box">
              <span className={`hamburger-bar ${mobileOpen ? 'bar-open-1' : ''}`} />
              <span className={`hamburger-bar ${mobileOpen ? 'bar-open-2' : ''}`} />
              <span className={`hamburger-bar ${mobileOpen ? 'bar-open-3' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Backdrop overlay */}
      {mobileOpen && (
        <div
          className="navbar__backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="navbar__mobile">
          <div className="mobile-theme-row">
            <span>Color Theme</span>
            <button
              className="theme-toggle-btn theme-toggle-btn--mobile"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              <span className="theme-icon">{theme === 'dark' ? '☀️' : '🌙'}</span>
              <span className="theme-label">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
          </div>

          <div className="navbar__mobile-list">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`navbar__mobile-link ${activeSection === link.href.slice(1) ? 'navbar__mobile-link--active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                <span>{link.label}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5 }}>
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </a>
            ))}
          </div>

          <div className="navbar__mobile-cta-wrap">
            <a
              href="#contact"
              className="btn-primary navbar__mobile-cta"
              onClick={() => setMobileOpen(false)}
            >
              Get a Free Quote
            </a>
          </div>
        </div>
      )}

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          width: 100%;
          max-width: 100vw;
          z-index: 1000;
          padding: 1rem 0;
          transition: background 0.3s ease, padding 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
          box-sizing: border-box;
        }
        .navbar--scrolled {
          background: rgba(8, 11, 20, 0.92);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding: 0.75rem 0;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
        }
        .navbar--open {
          background: rgba(8, 11, 20, 0.98) !important;
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        :global([data-theme="light"]) .navbar--scrolled {
          background: rgba(255, 255, 255, 0.94);
          border-bottom: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
        }
        :global([data-theme="light"]) .navbar--open {
          background: rgba(255, 255, 255, 0.98) !important;
          border-bottom: 1px solid rgba(15, 23, 42, 0.08);
        }

        .navbar__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          width: 100%;
          max-width: 100%;
          box-sizing: border-box;
        }
        .navbar__logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          flex-shrink: 1;
          min-width: 0;
        }
        .navbar__logo-img-wrap {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          overflow: hidden;
          background: #ffffff;
          padding: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 16px rgba(0, 212, 255, 0.3);
          flex-shrink: 0;
        }
        .navbar__logo-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .navbar__logo-text-group {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .navbar__logo-text {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.15rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: var(--color-text);
          line-height: 1.1;
          white-space: nowrap;
        }
        .navbar__logo-sub {
          font-size: 0.65rem;
          color: var(--color-text-muted);
          font-weight: 500;
          letter-spacing: 0.04em;
          white-space: nowrap;
        }
        .navbar__links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          flex-shrink: 0;
        }
        .navbar__link {
          padding: 6px 12px;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--color-text-secondary);
          border-radius: 8px;
          transition: color 0.2s, background 0.2s;
          text-decoration: none;
          white-space: nowrap;
        }
        .navbar__link:hover, .navbar__link--active {
          color: var(--color-text);
          background: var(--color-surface-hover);
        }
        .navbar__link--active { color: #00D4FF; font-weight: 600; }
        :global([data-theme="light"]) .navbar__link--active { color: #4F46E5; font-weight: 700; }
        
        .navbar__actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-shrink: 0;
        }
        .navbar__cta { 
          padding: 9px 20px; 
          font-size: 0.875rem; 
          white-space: nowrap;
        }

        .theme-toggle-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 7px 12px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 999px;
          color: var(--color-text);
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          backdrop-filter: blur(8px);
          flex-shrink: 0;
        }
        :global([data-theme="light"]) .theme-toggle-btn {
          background: rgba(15, 23, 42, 0.04);
          border-color: rgba(15, 23, 42, 0.12);
          color: #0F172A;
        }
        .theme-toggle-btn:hover {
          background: rgba(108, 99, 255, 0.15);
          border-color: rgba(108, 99, 255, 0.4);
          transform: translateY(-1px);
        }
        .theme-icon {
          font-size: 0.95rem;
          line-height: 1;
        }
        .theme-label {
          font-size: 0.8rem;
          letter-spacing: 0.02em;
        }

        /* Hamburger button */
        .navbar__hamburger {
          display: none;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          padding: 0;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          cursor: pointer;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }
        :global([data-theme="light"]) .navbar__hamburger {
          background: rgba(15, 23, 42, 0.04);
          border-color: rgba(15, 23, 42, 0.12);
        }
        .navbar__hamburger:hover, .navbar__hamburger.is-active {
          background: rgba(108, 99, 255, 0.15);
          border-color: rgba(108, 99, 255, 0.4);
        }
        .hamburger-box {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 4px;
          width: 18px;
          height: 18px;
        }
        .hamburger-bar {
          display: block;
          width: 100%;
          height: 2px;
          background: var(--color-text);
          border-radius: 2px;
          transition: all 0.25s ease-in-out;
        }
        :global([data-theme="light"]) .hamburger-bar {
          background: #0F172A;
        }
        .bar-open-1 {
          transform: translateY(6px) rotate(45deg);
        }
        .bar-open-2 {
          opacity: 0;
          transform: scaleX(0);
        }
        .bar-open-3 {
          transform: translateY(-6px) rotate(-45deg);
        }

        /* Backdrop overlay */
        .navbar__backdrop {
          position: fixed;
          inset: 0;
          top: 60px;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          z-index: 998;
          animation: fadeIn 0.2s ease-out;
        }

        /* Mobile drawer */
        .navbar__mobile {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          padding: 1rem 1.25rem 1.5rem;
          background: rgba(8, 11, 20, 0.98);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
          max-height: calc(100vh - 70px);
          overflow-y: auto;
          z-index: 999;
          box-sizing: border-box;
          animation: mobileSlide 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        :global([data-theme="light"]) .navbar__mobile {
          background: rgba(255, 255, 255, 0.98);
          border-top-color: rgba(15, 23, 42, 0.08);
          border-bottom-color: rgba(15, 23, 42, 0.1);
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.1);
        }

        @keyframes mobileSlide {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .mobile-theme-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 12px 14px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 0.5rem;
          font-size: 0.85rem;
          color: var(--color-text-muted);
          font-weight: 600;
        }
        :global([data-theme="light"]) .mobile-theme-row {
          border-bottom-color: rgba(15, 23, 42, 0.08);
          color: #64748B;
        }

        .navbar__mobile-list {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .navbar__mobile-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px;
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--color-text-secondary);
          border-radius: 8px;
          transition: all 0.2s ease;
          text-decoration: none;
        }
        .navbar__mobile-link:hover, .navbar__mobile-link--active {
          color: var(--color-text);
          background: var(--color-surface-hover);
        }
        .navbar__mobile-link--active {
          color: #00D4FF;
          font-weight: 600;
          background: rgba(0, 212, 255, 0.08);
        }
        :global([data-theme="light"]) .navbar__mobile-link {
          color: #475569;
        }
        :global([data-theme="light"]) .navbar__mobile-link:hover,
        :global([data-theme="light"]) .navbar__mobile-link--active {
          color: #0F172A;
          background: rgba(15, 23, 42, 0.05);
        }
        :global([data-theme="light"]) .navbar__mobile-link--active {
          color: #0284C7;
          background: rgba(2, 132, 199, 0.08);
        }

        .navbar__mobile-cta-wrap {
          margin-top: 0.75rem;
          padding-top: 0.75rem;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        :global([data-theme="light"]) .navbar__mobile-cta-wrap {
          border-top-color: rgba(15, 23, 42, 0.08);
        }
        .navbar__mobile-cta {
          display: flex;
          width: 100%;
          justify-content: center;
          text-align: center;
          padding: 12px;
          font-size: 0.95rem;
          box-sizing: border-box;
        }

        @media (max-width: 1024px) {
          .navbar__links { display: none; }
          .navbar__cta { display: none; }
          .navbar__hamburger { display: flex; }
        }

        @media (max-width: 640px) {
          .navbar__logo-sub { display: none; }
          .theme-label { display: none; }
          .theme-toggle-btn {
            padding: 0;
            width: 38px;
            height: 38px;
            border-radius: 10px;
          }
          .theme-toggle-btn--mobile {
            width: auto;
            height: auto;
            padding: 6px 12px;
            border-radius: 999px;
          }
          .theme-toggle-btn--mobile .theme-label {
            display: inline;
          }
          .navbar__inner {
            gap: 0.5rem;
          }
          .navbar__actions {
            gap: 0.5rem;
          }
          .navbar__logo-text {
            font-size: 1.05rem;
          }
        }
      `}</style>
    </header>
  );
}

