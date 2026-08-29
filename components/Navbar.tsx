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
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Load theme preference on mount
  useEffect(() => {
    const saved = localStorage.getItem('deepmind_theme') as 'dark' | 'light' | null;
    if (saved === 'light' || saved === 'dark') {
      setTheme(saved);
      document.documentElement.setAttribute('data-theme', saved);
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('deepmind_theme', nextTheme);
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

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#hero" className="navbar__logo">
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
          <button
            id="mobile-menu-btn"
            className="navbar__hamburger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span className={`hamburger-bar ${mobileOpen ? 'bar-open-1' : ''}`} />
            <span className={`hamburger-bar ${mobileOpen ? 'bar-open-2' : ''}`} />
            <span className={`hamburger-bar ${mobileOpen ? 'bar-open-3' : ''}`} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile">
          <div className="mobile-theme-row">
            <span>Theme Mode</span>
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              <span className="theme-icon">{theme === 'dark' ? '☀️' : '🌙'}</span>
              <span className="theme-label">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
          </div>

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn-primary" style={{ marginTop: '1rem', textAlign: 'center' }} onClick={() => setMobileOpen(false)}>
            Get a Free Quote
          </a>
        </div>
      )}



      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 1rem 0;
          transition: all 0.3s ease;
        }
        .navbar--scrolled {
          background: rgba(8, 11, 20, 0.9);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.08);
          padding: 0.75rem 0;
          box-shadow: 0 4px 20px rgba(0,0,0,0.4);
        }
        .navbar__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
        }
        .navbar__logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          flex-shrink: 0;
        }
        .navbar__logo-img-wrap {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          overflow: hidden;
          background: #ffffff;
          padding: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 16px rgba(0, 212, 255, 0.3);
        }
        .navbar__logo-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .navbar__logo-text-group {
          display: flex;
          flex-direction: column;
        }
        .navbar__logo-text {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.2rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: var(--color-text);
          line-height: 1.1;
        }
        .navbar__logo-sub {
          font-size: 0.65rem;
          color: var(--color-text-muted);
          font-weight: 500;
          letter-spacing: 0.04em;
        }
        .navbar__links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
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
        .navbar__link--active { color: #00D4FF; }
        .navbar__actions {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-shrink: 0;
        }
        .navbar__cta { padding: 10px 22px; font-size: 0.875rem; }


        .theme-toggle-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 999px;
          color: var(--color-text);
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          backdrop-filter: blur(8px);
        }
        .theme-toggle-btn:hover {
          background: rgba(108, 99, 255, 0.15);
          border-color: rgba(108, 99, 255, 0.4);
          transform: translateY(-1px);
        }
        .theme-icon {
          font-size: 1rem;
          line-height: 1;
        }
        .theme-label {
          font-size: 0.8rem;
          letter-spacing: 0.02em;
        }
        .mobile-theme-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 16px 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          margin-bottom: 0.5rem;
          font-size: 0.85rem;
          color: #94a3b8;
          font-weight: 600;
        }
        .navbar__hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          padding: 4px;
          background: none;
          border: none;
          cursor: pointer;
        }
        .hamburger-bar {
          display: block;
          width: 22px;
          height: 2px;
          background: var(--color-text);
          border-radius: 2px;
          transition: all 0.3s;
        }
        .bar-open-1 { transform: rotate(45deg) translate(5px, 5px); }
        .bar-open-2 { opacity: 0; }
        .bar-open-3 { transform: rotate(-45deg) translate(5px, -5px); }
        .navbar__mobile {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          padding: 1rem 1.5rem 1.5rem;
          background: var(--color-bg-secondary);
          border-top: 1px solid var(--color-border);
        }
        .navbar__mobile-link {
          padding: 12px 16px;
          font-size: 1rem;
          font-weight: 500;
          color: var(--color-text-secondary);
          border-radius: 8px;
          transition: color 0.2s, background 0.2s;
          text-decoration: none;
        }
        .navbar__mobile-link:hover { color: var(--color-text); background: var(--color-surface-hover); }
        @media (max-width: 1080px) { .navbar__links { display: none; } }
        @media (max-width: 768px) {
          .navbar__cta { display: none; }
          .navbar__hamburger { display: flex; }
        }
      `}</style>
    </header>
  );
}
