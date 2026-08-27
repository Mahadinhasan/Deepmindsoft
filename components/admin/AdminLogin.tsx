'use client';
import React, { useState } from 'react';
import Image from 'next/image';

interface AdminLoginProps {
  onSuccess: () => void;
}

export default function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('deepmind2026');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Authentication failed. Please check credentials.');
      }

      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-wrapper">
      <div className="admin-login-bg-glow"></div>
      <div className="admin-login-card glass-card">
        <div className="admin-login-brand">
          <div className="brand-logo-wrap">
            <Image
              src="/logo.png"
              alt="Deepmind soft logo"
              width={48}
              height={48}
              priority
              className="brand-logo-img"
            />
          </div>
          <h1 className="brand-title">
            Deepmind <span className="gradient-text">Admin</span>
          </h1>
          <p className="brand-subtitle">Management & Content Control Panel</p>
        </div>

        {error && (
          <div className="login-error-alert">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="form-group">
            <label className="form-label" htmlFor="admin-username">
              Username
            </label>
            <div className="input-wrap">
              <span className="input-icon">👤</span>
              <input
                id="admin-username"
                type="text"
                className="form-input"
                placeholder="Enter admin username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="admin-password">
              Password
            </label>
            <div className="input-wrap">
              <span className="input-icon">🔒</span>
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? '👁️' : '🙈'}
              </button>
            </div>
          </div>

          <div className="demo-credentials-badge">
            <div className="demo-badge-title">
              <span>⚡</span> <strong>Default Credentials:</strong>
            </div>
            <div className="demo-badge-details">
              <span>User: <code>admin</code></span>
              <span>Pass: <code>deepmind2026</code></span>
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary-admin submit-btn"
            disabled={loading}
          >
            {loading ? (
              <span className="spinner-wrap">
                <span className="admin-spinner"></span> Authenticating...
              </span>
            ) : (
              'Sign In to Admin Panel →'
            )}
          </button>
        </form>

        <div className="admin-login-footer">
          <a href="/" className="back-link">
            ← Return to Deepmind Soft Live Site
          </a>
        </div>
      </div>

      <style jsx>{`
        .admin-login-wrapper {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #060913;
          position: relative;
          padding: 1.5rem;
          overflow: hidden;
        }
        .admin-login-bg-glow {
          position: absolute;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(108, 99, 255, 0.25) 0%, rgba(0, 212, 255, 0.15) 50%, transparent 70%);
          filter: blur(80px);
          pointer-events: none;
          z-index: 0;
        }
        .admin-login-card {
          width: 100%;
          max-width: 440px;
          background: rgba(13, 20, 36, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 20px;
          padding: 2.5rem 2rem;
          position: relative;
          z-index: 1;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.6), 0 0 30px rgba(108, 99, 255, 0.15);
        }
        .admin-login-brand {
          text-align: center;
          margin-bottom: 2rem;
        }
        .brand-logo-wrap {
          width: 60px;
          height: 60px;
          margin: 0 auto 1rem;
          background: #ffffff;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 24px rgba(0, 212, 255, 0.4);
        }
        .brand-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.6rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 0.35rem;
        }
        .brand-subtitle {
          font-size: 0.85rem;
          color: #94a3b8;
        }
        .login-error-alert {
          background: rgba(239, 68, 68, 0.15);
          border: 1px solid rgba(239, 68, 68, 0.35);
          color: #fca5a5;
          padding: 0.75rem 1rem;
          border-radius: 10px;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 1.5rem;
        }
        .admin-login-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .form-label {
          font-size: 0.8rem;
          font-weight: 600;
          color: #cbd5e1;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }
        .input-icon {
          position: absolute;
          left: 12px;
          font-size: 1rem;
          opacity: 0.7;
          pointer-events: none;
        }
        .form-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          padding: 12px 14px 12px 40px;
          color: #ffffff;
          font-size: 0.92rem;
          outline: none;
          transition: all 0.2s;
        }
        .form-input:focus {
          border-color: #6c63ff;
          background: rgba(108, 99, 255, 0.06);
          box-shadow: 0 0 0 3px rgba(108, 99, 255, 0.2);
        }
        .password-toggle {
          position: absolute;
          right: 12px;
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1rem;
          opacity: 0.7;
          transition: opacity 0.2s;
        }
        .password-toggle:hover { opacity: 1; }
        .demo-credentials-badge {
          background: rgba(0, 212, 255, 0.06);
          border: 1px dashed rgba(0, 212, 255, 0.3);
          border-radius: 10px;
          padding: 0.75rem 1rem;
          font-size: 0.8rem;
          color: #94a3b8;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .demo-badge-title {
          color: #00d4ff;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .demo-badge-details {
          display: flex;
          gap: 12px;
        }
        .demo-badge-details code {
          background: rgba(255, 255, 255, 0.1);
          padding: 2px 6px;
          border-radius: 4px;
          color: #ffffff;
          font-family: monospace;
        }
        .submit-btn {
          margin-top: 0.5rem;
          padding: 13px;
          background: linear-gradient(135deg, #6c63ff, #00d4ff);
          border: none;
          border-radius: 10px;
          color: white;
          font-weight: 700;
          font-size: 0.95rem;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(108, 99, 255, 0.35);
          transition: all 0.2s;
        }
        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(108, 99, 255, 0.5);
        }
        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .spinner-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .admin-spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }
        .admin-login-footer {
          margin-top: 2rem;
          text-align: center;
        }
        .back-link {
          color: #64748b;
          font-size: 0.85rem;
          text-decoration: none;
          transition: color 0.2s;
        }
        .back-link:hover {
          color: #00d4ff;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
