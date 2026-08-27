'use client';
import React from 'react';

interface ConfirmModalProps {
  isOpen: boolean;
  title?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isDanger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmModal({
  isOpen,
  title = 'Confirm Action',
  message,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  isDanger = true,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="confirm-overlay" onClick={onCancel}>
      <div className="confirm-box" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-icon">{isDanger ? '⚠️' : '❓'}</div>
        <h3 className="confirm-title">{title}</h3>
        <p className="confirm-msg">{message}</p>
        <div className="confirm-actions">
          <button type="button" className="btn-cancel" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button
            type="button"
            className={isDanger ? 'btn-danger' : 'btn-primary-admin'}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>

      <style jsx>{`
        .confirm-overlay {
          position: fixed;
          inset: 0;
          background: rgba(3, 6, 15, 0.85);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          padding: 1.5rem;
          animation: fadeIn 0.15s ease-out;
        }
        .confirm-box {
          width: 100%;
          max-width: 440px;
          background: #0f172a;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 16px;
          padding: 2rem;
          text-align: center;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7);
        }
        .confirm-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }
        .confirm-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: white;
          margin-bottom: 0.5rem;
          font-family: 'Space Grotesk', sans-serif;
        }
        .confirm-msg {
          font-size: 0.9rem;
          color: #94a3b8;
          line-height: 1.5;
          margin-bottom: 1.75rem;
        }
        .confirm-actions {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
        }
        .btn-cancel {
          padding: 10px 20px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #cbd5e1;
          font-weight: 600;
          font-size: 0.875rem;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn-cancel:hover {
          background: rgba(255, 255, 255, 0.14);
        }
        .btn-danger {
          padding: 10px 22px;
          border-radius: 8px;
          background: linear-gradient(135deg, #ef4444, #dc2626);
          border: none;
          color: white;
          font-weight: 600;
          font-size: 0.875rem;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(239, 68, 68, 0.4);
          transition: opacity 0.2s, transform 0.1s;
        }
        .btn-danger:hover {
          opacity: 0.92;
          transform: translateY(-1px);
        }
        .btn-primary-admin {
          padding: 10px 22px;
          border-radius: 8px;
          background: linear-gradient(135deg, #6c63ff, #00d4ff);
          border: none;
          color: white;
          font-weight: 600;
          font-size: 0.875rem;
          cursor: pointer;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
