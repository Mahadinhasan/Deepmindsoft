'use client';
import React, { useEffect } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidth?: string;
}

export default function Modal({ isOpen, onClose, title, children, maxWidth = '650px' }: ModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="admin-modal-overlay" onClick={onClose}>
      <div
        className="admin-modal-container"
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="admin-modal-header">
          <h3 className="admin-modal-title">{title}</h3>
          <button className="admin-modal-close" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>
        <div className="admin-modal-body">{children}</div>
      </div>

      <style jsx>{`
        .admin-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(4, 7, 15, 0.82);
          backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 1.5rem;
          animation: fadeIn 0.2s ease-out;
        }
        .admin-modal-container {
          width: 100%;
          max-height: 90vh;
          background: #0d1322;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 18px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 35px rgba(108, 99, 255, 0.15);
          overflow: hidden;
          animation: scaleIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .admin-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 1.75rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.02);
        }
        .admin-modal-title {
          margin: 0;
          font-size: 1.2rem;
          font-weight: 700;
          color: #ffffff;
          font-family: 'Space Grotesk', sans-serif;
          letter-spacing: -0.01em;
        }
        .admin-modal-close {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #94a3b8;
          width: 32px;
          height: 32px;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.9rem;
          transition: all 0.2s;
        }
        .admin-modal-close:hover {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
          border-color: rgba(239, 68, 68, 0.4);
        }
        .admin-modal-body {
          padding: 1.75rem;
          overflow-y: auto;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.96) translateY(8px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @media (max-width: 640px) {
          .admin-modal-overlay {
            padding: 0.75rem;
          }
          .admin-modal-container {
            max-height: 92dvh;
            border-radius: 14px;
          }
          .admin-modal-header {
            padding: 1rem 1.15rem;
          }
          .admin-modal-title {
            font-size: 1.05rem;
          }
          .admin-modal-body {
            padding: 1.15rem;
          }
        }
      `}</style>
    </div>
  );
}
