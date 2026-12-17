'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { useSiteData } from '@/lib/DataContext';
import DashboardOverview from './DashboardOverview';
import ServicesManager from './ServicesManager';
import ProductsManager from './ProductsManager';
import PortfolioManager from './PortfolioManager';
import BlogManager from './BlogManager';
import TeamManager from './TeamManager';
import CareersManager from './CareersManager';
import TestimonialsManager from './TestimonialsManager';
import PricingManager from './PricingManager';
import FAQManager from './FAQManager';
import InquiriesManager from './InquiriesManager';
import HeroManager from './HeroManager';
import SettingsManager from './SettingsManager';

interface AdminLayoutProps {
  onLogout: () => void;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'hero', label: 'Hero & Branding', icon: '✨' },
  { id: 'services', label: 'Services', icon: '💻', badgeKey: 'services' },
  { id: 'products', label: 'Products Suite', icon: '📦', badgeKey: 'products' },
  { id: 'portfolio', label: 'Portfolio Projects', icon: '🚀', badgeKey: 'portfolioItems' },
  { id: 'blog', label: 'Blog & Articles', icon: '✍️', badgeKey: 'blogPosts' },
  { id: 'team', label: 'Team Members', icon: '👥', badgeKey: 'teamMembers' },
  { id: 'careers', label: 'Job Openings', icon: '💼', badgeKey: 'jobListings' },
  { id: 'testimonials', label: 'Testimonials', icon: '⭐', badgeKey: 'testimonials' },
  { id: 'pricing', label: 'Pricing & Plans', icon: '💰' },
  { id: 'faqs', label: 'FAQ', icon: '❓', badgeKey: 'faqs' },
  { id: 'inquiries', label: 'Inquiries & Inbox', icon: '📨', badgeKey: 'inquiries', isLead: true },
  { id: 'settings', label: 'Settings & Security', icon: '⚙️' },
];

export default function AdminLayout({ onLogout }: AdminLayoutProps) {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { data } = useSiteData();

  const newInquiriesCount = (data.inquiries || []).filter((i: any) => i.status === 'new').length;

  return (
    <div className="admin-shell">
      {/* Sidebar Backdrop on Mobile */}
      {sidebarOpen && (
        <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Admin Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-logo-box">
            <Image
              src="/logo.png"
              alt="Deepmind soft"
              width={34}
              height={34}
              priority
              className="brand-img"
            />
          </div>
          <div className="brand-info">
            <span className="brand-name">
              Deepmind <span className="gradient-text">Admin</span>
            </span>
            <span className="brand-badge">Control Hub</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <span className="nav-section-title">MAIN MANAGEMENT</span>
          {NAV_ITEMS.map((item) => {
            const count = item.badgeKey ? (data as any)[item.badgeKey]?.length : null;
            const isLeadBadge = item.isLead && newInquiriesCount > 0;
            return (
              <button
                key={item.id}
                className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
                {isLeadBadge ? (
                  <span className="lead-badge">{newInquiriesCount} new</span>
                ) : count !== null && count !== undefined ? (
                  <span className="nav-counter">{count}</span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <a href="/" target="_blank" rel="noopener noreferrer" className="btn-public-site">
            <span>🌐</span> View Live Website
          </a>
          <button className="btn-logout" onClick={onLogout}>
            <span>🚪</span> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="admin-main">
        {/* Top Navbar */}
        <header className="admin-topbar">
          <div className="topbar-left">
            <button
              className="hamburger-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle Sidebar"
            >
              ☰
            </button>
            <div className="breadcrumb">
              <span className="bc-root">Deepmind Soft Admin</span>
              <span className="bc-sep">/</span>
              <span className="bc-current">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label || 'Dashboard'}
              </span>
            </div>
          </div>

          <div className="topbar-right">
            <a href="/" target="_blank" rel="noopener noreferrer" className="top-live-btn">
              <span>↗</span> Public Site
            </a>
            <div className="admin-profile-pill">
              <span className="admin-avatar">AD</span>
              <div className="admin-user-info">
                <span className="admin-name">Administrator</span>
                <span className="admin-role">Super Admin</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="admin-content">
          {activeTab === 'dashboard' && <DashboardOverview onNavigate={setActiveTab} />}
          {activeTab === 'hero' && <HeroManager />}
          {activeTab === 'services' && <ServicesManager />}
          {activeTab === 'products' && <ProductsManager />}
          {activeTab === 'portfolio' && <PortfolioManager />}
          {activeTab === 'blog' && <BlogManager />}
          {activeTab === 'team' && <TeamManager />}
          {activeTab === 'careers' && <CareersManager />}
          {activeTab === 'testimonials' && <TestimonialsManager />}
          {activeTab === 'pricing' && <PricingManager />}
          {activeTab === 'faqs' && <FAQManager />}
          {activeTab === 'inquiries' && <InquiriesManager />}
          {activeTab === 'settings' && <SettingsManager />}
        </main>
      </div>

      <style jsx>{`
        .admin-shell {
          display: flex;
          min-height: 100vh;
          background: #060913;
          color: #ffffff;
          font-family: inherit;
        }
        .sidebar-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(4px);
          z-index: 100;
          display: none;
        }
        .admin-sidebar {
          width: 270px;
          background: #0a0f1d;
          border-right: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 0;
          bottom: 0;
          left: 0;
          z-index: 101;
          transition: transform 0.3s ease;
        }
        .sidebar-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 1.5rem 1.25rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }
        .brand-logo-box {
          width: 40px;
          height: 40px;
          background: #ffffff;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2px;
          box-shadow: 0 0 14px rgba(0, 212, 255, 0.3);
        }
        .brand-info {
          display: flex;
          flex-direction: column;
        }
        .brand-name {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.15rem;
          font-weight: 800;
          color: white;
          line-height: 1.1;
        }
        .brand-badge {
          font-size: 0.65rem;
          color: #94a3b8;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .sidebar-nav {
          flex: 1;
          overflow-y: auto;
          padding: 1.25rem 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .nav-section-title {
          font-size: 0.68rem;
          font-weight: 700;
          color: #64748b;
          letter-spacing: 0.06em;
          padding: 0.5rem 0.75rem;
        }
        .nav-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          background: none;
          border: none;
          padding: 10px 12px;
          border-radius: 10px;
          color: #94a3b8;
          font-size: 0.88rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
        }
        .nav-btn:hover {
          background: rgba(255, 255, 255, 0.05);
          color: white;
        }
        .nav-btn.active {
          background: linear-gradient(135deg, rgba(108, 99, 255, 0.25), rgba(0, 212, 255, 0.15));
          color: white;
          border: 1px solid rgba(108, 99, 255, 0.3);
          font-weight: 700;
        }
        .nav-icon {
          font-size: 1.1rem;
        }
        .nav-label {
          flex: 1;
        }
        .nav-counter {
          font-size: 0.72rem;
          background: rgba(255, 255, 255, 0.06);
          padding: 2px 7px;
          border-radius: 999px;
          color: #cbd5e1;
        }
        .lead-badge {
          font-size: 0.68rem;
          font-weight: 700;
          background: #ef4444;
          color: white;
          padding: 2px 7px;
          border-radius: 999px;
          animation: pulse 1.5s infinite;
        }
        .sidebar-footer {
          padding: 1rem 0.85rem;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .btn-public-site {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 8px;
          padding: 8px 12px;
          color: #cbd5e1;
          font-size: 0.82rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.2s;
        }
        .btn-public-site:hover {
          background: rgba(0, 212, 255, 0.15);
          color: #00d4ff;
          border-color: #00d4ff;
        }
        .btn-logout {
          display: flex;
          align-items: center;
          gap: 8px;
          background: none;
          border: none;
          border-radius: 8px;
          padding: 8px 12px;
          color: #f87171;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
          text-align: left;
        }
        .btn-logout:hover {
          background: rgba(239, 68, 68, 0.12);
        }
        .admin-main {
          flex: 1;
          margin-left: 270px;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .admin-topbar {
          height: 68px;
          background: rgba(10, 15, 29, 0.8);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          position: sticky;
          top: 0;
          z-index: 50;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2rem;
        }
        .topbar-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .hamburger-btn {
          display: none;
          background: none;
          border: none;
          color: white;
          font-size: 1.4rem;
          cursor: pointer;
        }
        .breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.88rem;
        }
        .bc-root {
          color: #64748b;
        }
        .bc-sep {
          color: #475569;
        }
        .bc-current {
          color: white;
          font-weight: 700;
        }
        .topbar-right {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .top-live-btn {
          font-size: 0.82rem;
          font-weight: 600;
          color: #00d4ff;
          text-decoration: none;
          background: rgba(0, 212, 255, 0.08);
          border: 1px solid rgba(0, 212, 255, 0.25);
          padding: 6px 14px;
          border-radius: 8px;
          transition: all 0.2s;
        }
        .top-live-btn:hover {
          background: rgba(0, 212, 255, 0.2);
        }
        .admin-profile-pill {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 5px 12px 5px 6px;
          border-radius: 999px;
        }
        .admin-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6c63ff, #00d4ff);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 0.75rem;
        }
        .admin-user-info {
          display: flex;
          flex-direction: column;
        }
        .admin-name {
          font-size: 0.8rem;
          font-weight: 700;
          line-height: 1.1;
        }
        .admin-role {
          font-size: 0.65rem;
          color: #10b981;
        }
        .admin-content {
          padding: 2rem;
          flex: 1;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @media (max-width: 900px) {
          .admin-shell {
            overflow-x: hidden;
          }
          .admin-sidebar {
            transform: translateX(-100%);
          }
          .admin-sidebar.sidebar-open {
            transform: translateX(0);
          }
          .sidebar-backdrop {
            display: block;
          }
          .admin-main {
            margin-left: 0;
            width: 100%;
          }
          .hamburger-btn {
            display: block;
            padding: 4px 8px;
          }
          .admin-topbar {
            padding: 0 1rem;
            gap: 0.5rem;
          }
          .admin-content {
            padding: 1rem;
          }
        }
        @media (max-width: 640px) {
          .bc-root,
          .bc-sep,
          .admin-user-info {
            display: none;
          }
          .admin-profile-pill {
            padding: 4px;
          }
          .top-live-btn {
            padding: 5px 10px;
            font-size: 0.76rem;
          }
          .bc-current {
            font-size: 0.92rem;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 160px;
          }
        }
      `}</style>

      {/* Global Mobile Responsive Rules Across All Admin Modules */}
      <style jsx global>{`
        @media (max-width: 768px) {
          .admin-content .crud-header,
          .admin-content .crud-toolbar {
            flex-direction: column;
            align-items: stretch !important;
            gap: 0.75rem !important;
          }
          .admin-content .crud-header .btn-primary-admin,
          .admin-content .crud-toolbar .btn-primary-admin {
            width: 100%;
            justify-content: center;
          }
          .admin-content .crud-title {
            font-size: 1.25rem !important;
          }
          .admin-content .services-grid,
          .admin-content .products-grid,
          .admin-content .portfolio-grid,
          .admin-content .blog-grid,
          .admin-content .team-grid,
          .admin-content .careers-grid,
          .admin-content .testimonials-grid,
          .admin-content .pricing-grid,
          .admin-content .stats-grid,
          .admin-content .dash-grid,
          .admin-content .settings-grid,
          .admin-content .hero-grid,
          .admin-content .detail-grid,
          .admin-content .form-row-2,
          .admin-content .form-row-3,
          .admin-content .form-row-4,
          .admin-content .form-grid-2,
          .admin-content .form-grid-3,
          .admin-content .form-grid-4,
          .admin-content .stat-input-row,
          .admin-content .stats-inputs-row,
          .admin-content .price-tier-row {
            grid-template-columns: minmax(0, 1fr) !important;
          }
          .admin-content .inbox-tabs,
          .admin-content .filter-tabs,
          .admin-content .tabs-row,
          .admin-content .category-filters {
            width: 100% !important;
            max-width: 100%;
            overflow-x: auto;
            flex-wrap: nowrap;
            -webkit-overflow-scrolling: touch;
          }
          .admin-content .tab-btn,
          .admin-content .filter-tab {
            white-space: nowrap;
            flex-shrink: 0;
          }
          .admin-content .table-container,
          .admin-content .table-wrap,
          .admin-content .inbox-table-wrap {
            width: 100%;
            max-width: 100%;
            overflow-x: auto !important;
            -webkit-overflow-scrolling: touch;
          }
          .admin-content .card-actions,
          .admin-content .modal-actions,
          .admin-content .detail-modal-footer {
            flex-wrap: wrap;
          }
          .admin-content .admin-toast {
            left: 1rem !important;
            right: 1rem !important;
            top: 1rem !important;
            text-align: center;
          }
        }
        @media (max-width: 480px) {
          .admin-content .modal-actions > button,
          .admin-content .detail-modal-footer > a,
          .admin-content .detail-modal-footer > button {
            width: 100%;
            justify-content: center;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
}
