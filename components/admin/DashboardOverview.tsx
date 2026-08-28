'use client';
import React, { useState, useEffect } from 'react';
import { useSiteData } from '@/lib/DataContext';

interface DashboardOverviewProps {
  onNavigate: (tab: string) => void;
}

export default function DashboardOverview({ onNavigate }: DashboardOverviewProps) {
  const { data } = useSiteData();
  const [dhakaTime, setDhakaTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Dhaka',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      const dateStr = now.toLocaleDateString('en-US', {
        timeZone: 'Asia/Dhaka',
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
      setDhakaTime(`${dateStr} • ${timeStr} (BST / UTC+6)`);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const statsCards = [
    {
      id: 'services',
      title: 'Services',
      count: data.services?.length || 0,
      icon: '💻',
      color: '#6C63FF',
      sub: 'Core software capabilities',
    },
    {
      id: 'products',
      title: 'Products Suite',
      count: data.products?.length || 0,
      icon: '📦',
      color: '#00D4FF',
      sub: 'ERP, CRM, ShopVault, Ops',
    },
    {
      id: 'portfolio',
      title: 'Portfolio Projects',
      count: data.portfolioItems?.length || 0,
      icon: '🚀',
      color: '#10B981',
      sub: 'Delivered enterprise apps',
    },
    {
      id: 'blog',
      title: 'Blog Articles',
      count: data.blogPosts?.length || 0,
      icon: '✍️',
      color: '#F59E0B',
      sub: 'Published insights & guides',
    },
    {
      id: 'team',
      title: 'Team Members',
      count: data.teamMembers?.length || 0,
      icon: '👥',
      color: '#8B5CF6',
      sub: 'Engineers & Architects',
    },
    {
      id: 'careers',
      title: 'Active Job Openings',
      count: data.jobListings?.length || 0,
      icon: '💼',
      color: '#EC4899',
      sub: 'Open roles in Dhaka',
    },
    {
      id: 'testimonials',
      title: 'Client Reviews',
      count: data.testimonials?.length || 0,
      icon: '⭐',
      color: '#F97316',
      sub: '5-star enterprise reviews',
    },
    {
      id: 'inquiries',
      title: 'Client Inquiries',
      count: data.inquiries?.length || 0,
      icon: '📨',
      color: '#06B6D4',
      sub: `${data.inquiries?.filter((i: any) => i.status === 'new').length || 0} unread leads`,
      highlight: true,
    },
  ];

  const recentInquiries = (data.inquiries || []).slice(0, 4);

  return (
    <div className="overview-container">
      {/* Top Banner with Clock & Status */}
      <div className="overview-banner">
        <div className="banner-text">
          <span className="live-status-pill">
            <span className="live-dot"></span> System Live & Operational
          </span>
          <h2 className="banner-title">
            Welcome to Deepmind Soft <span className="gradient-text">Control Center</span>
          </h2>
          <p className="banner-subtitle">
            Manage public services, software suites, blog, recruitment, and incoming client leads across Bangladesh and worldwide.
          </p>
        </div>
        <div className="time-card">
          <span className="time-label">Headquarters Time</span>
          <span className="time-value">{dhakaTime || 'Loading clock...'}</span>
          <span className="time-zone">Banani, Dhaka 1213</span>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="stats-grid">
        {statsCards.map((card) => (
          <div
            key={card.id}
            className={`stat-card ${card.highlight ? 'stat-card-highlight' : ''}`}
            onClick={() => onNavigate(card.id)}
          >
            <div className="stat-card-top">
              <div className="stat-icon-wrap" style={{ background: `${card.color}15`, borderColor: `${card.color}35` }}>
                <span className="stat-icon">{card.icon}</span>
              </div>
              <span className="stat-count" style={{ color: card.color }}>
                {card.count}
              </span>
            </div>
            <h4 className="stat-title">{card.title}</h4>
            <p className="stat-sub">{card.sub}</p>
            <div className="stat-hover-action">
              <span>Manage {card.title} →</span>
            </div>
          </div>
        ))}
      </div>

      {/* Split Section: Quick Actions & Recent Leads */}
      <div className="overview-split">
        {/* Quick Actions Card */}
        <div className="split-card">
          <h3 className="section-heading">⚡ Quick Actions</h3>
          <p className="section-desc">Create or publish content instantly with 1-click shortcuts</p>
          <div className="quick-actions-grid">
            <button className="quick-btn" onClick={() => onNavigate('hero')}>
              <span>✨</span> Edit Hero Banner
            </button>
            <button className="quick-btn" onClick={() => onNavigate('team')}>
              <span>👥</span> Add Team Member
            </button>
            <button className="quick-btn" onClick={() => onNavigate('services')}>
              <span>💻</span> Add New Service
            </button>
            <button className="quick-btn" onClick={() => onNavigate('products')}>
              <span>📦</span> Launch Product
            </button>
            <button className="quick-btn" onClick={() => onNavigate('portfolio')}>
              <span>🚀</span> Add Project
            </button>
            <button className="quick-btn" onClick={() => onNavigate('blog')}>
              <span>✍️</span> Publish Article
            </button>
            <button className="quick-btn" onClick={() => onNavigate('inquiries')}>
              <span>📨</span> Check Inquiries Inbox
            </button>
          </div>
        </div>

        {/* Recent Inquiries Preview */}
        <div className="split-card">
          <div className="split-card-header">
            <div>
              <h3 className="section-heading">📨 Recent Client Inquiries</h3>
              <p className="section-desc">Latest messages from the public contact form</p>
            </div>
            <button className="btn-view-all" onClick={() => onNavigate('inquiries')}>
              View All ({data.inquiries?.length || 0}) →
            </button>
          </div>

          <div className="recent-inquiries-list">
            {recentInquiries.map((inq: any) => (
              <div
                key={inq.id}
                className="recent-inq-item"
                onClick={() => onNavigate('inquiries')}
              >
                <div className="inq-item-top">
                  <span className="inq-name">{inq.name}</span>
                  <span className={`status-tag ${inq.status}`}>{inq.status}</span>
                </div>
                <span className="inq-service">{inq.service} • {inq.budget}</span>
                <p className="inq-msg">{inq.message}</p>
              </div>
            ))}

            {recentInquiries.length === 0 && (
              <div className="empty-state">No inquiries received yet.</div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .overview-container {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }
        .overview-banner {
          background: linear-gradient(135deg, rgba(108, 99, 255, 0.12), rgba(0, 212, 255, 0.08));
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 18px;
          padding: 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.5rem;
        }
        .banner-text {
          flex: 1;
          min-width: 280px;
        }
        .live-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.3);
          color: #34d399;
          font-size: 0.78rem;
          font-weight: 700;
          padding: 4px 12px;
          border-radius: 999px;
          margin-bottom: 0.75rem;
        }
        .live-dot {
          width: 8px;
          height: 8px;
          background: #10b981;
          border-radius: 50%;
          box-shadow: 0 0 8px #10b981;
          animation: pulse 2s infinite;
        }
        .banner-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.75rem;
          font-weight: 800;
          color: white;
          margin: 0 0 0.5rem;
          line-height: 1.2;
        }
        .banner-subtitle {
          font-size: 0.9rem;
          color: #94a3b8;
          max-width: 650px;
          line-height: 1.5;
          margin: 0;
        }
        .time-card {
          background: rgba(0, 0, 0, 0.35);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 1.25rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 3px;
          text-align: right;
        }
        .time-label {
          font-size: 0.72rem;
          color: #64748b;
          text-transform: uppercase;
          font-weight: 700;
        }
        .time-value {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          color: #00d4ff;
        }
        .time-zone {
          font-size: 0.75rem;
          color: #94a3b8;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 1.25rem;
        }
        .stat-card {
          background: rgba(13, 20, 36, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          cursor: pointer;
          transition: all 0.25s ease;
          position: relative;
          overflow: hidden;
        }
        .stat-card:hover {
          transform: translateY(-3px);
          border-color: rgba(108, 99, 255, 0.4);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
        }
        .stat-card-highlight {
          border-color: rgba(0, 212, 255, 0.35);
          background: rgba(13, 20, 36, 0.9);
        }
        .stat-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .stat-icon-wrap {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          border: 1px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.3rem;
        }
        .stat-count {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 2rem;
          font-weight: 800;
        }
        .stat-title {
          font-size: 1.05rem;
          font-weight: 700;
          color: white;
          margin: 0;
        }
        .stat-sub {
          font-size: 0.8rem;
          color: #94a3b8;
          margin: 0;
        }
        .stat-hover-action {
          margin-top: 0.5rem;
          padding-top: 0.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          font-size: 0.78rem;
          color: #00d4ff;
          font-weight: 600;
        }
        .overview-split {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
        .split-card {
          background: rgba(13, 20, 36, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .split-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }
        .section-heading {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.2rem;
          font-weight: 700;
          color: white;
          margin: 0;
        }
        .section-desc {
          font-size: 0.8rem;
          color: #94a3b8;
          margin: 2px 0 0;
        }
        .btn-view-all {
          background: none;
          border: none;
          color: #00d4ff;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
        }
        .quick-actions-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
        }
        .quick-btn {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          padding: 12px 14px;
          color: white;
          font-weight: 600;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
        }
        .quick-btn:hover {
          background: rgba(108, 99, 255, 0.18);
          border-color: #6c63ff;
          transform: translateY(-2px);
        }
        .recent-inquiries-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .recent-inq-item {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 10px;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          gap: 3px;
          cursor: pointer;
          transition: background 0.15s;
        }
        .recent-inq-item:hover {
          background: rgba(255, 255, 255, 0.05);
        }
        .inq-item-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .inq-name {
          font-weight: 700;
          font-size: 0.9rem;
          color: white;
        }
        .status-tag {
          font-size: 0.7rem;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 4px;
          text-transform: uppercase;
        }
        .status-tag.new {
          background: rgba(239, 68, 68, 0.2);
          color: #f87171;
        }
        .status-tag.read {
          background: rgba(245, 158, 11, 0.2);
          color: #fbbf24;
        }
        .status-tag.replied {
          background: rgba(16, 185, 129, 0.2);
          color: #34d399;
        }
        .inq-service {
          font-size: 0.75rem;
          color: #00d4ff;
        }
        .inq-msg {
          font-size: 0.8rem;
          color: #94a3b8;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin: 0;
        }
        .empty-state {
          padding: 1.5rem;
          text-align: center;
          color: #64748b;
          font-size: 0.85rem;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @media (max-width: 900px) {
          .overview-split {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
