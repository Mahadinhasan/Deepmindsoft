'use client';
import React, { useState, useEffect } from 'react';
import AdminLogin from '@/components/admin/AdminLogin';
import AdminLayout from '@/components/admin/AdminLayout';
import { apiUrl } from '@/lib/api';
import { useSiteData } from '@/lib/DataContext';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const { refreshData } = useSiteData();

  useEffect(() => {
    // Strictly verify session token with server API
    const verifyServerSession = async () => {
      try {
        const res = await fetch(apiUrl('/api/admin/auth'), { cache: 'no-store', credentials: 'include' });
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) {
            setIsAuthenticated(true);
            await refreshData();
            return;
          }
        }
        setIsAuthenticated(false);
      } catch {
        setIsAuthenticated(false);
      }
    };

    verifyServerSession();
  }, [refreshData]);

  const handleLoginSuccess = async () => {
    setIsAuthenticated(true);
    await refreshData();
  };

  const handleLogout = async () => {
    try {
      await fetch(apiUrl('/api/admin/auth'), { method: 'DELETE', credentials: 'include' });
    } catch (e) {
      console.error(e);
    }
    setIsAuthenticated(false);
    await refreshData();
  };


  if (isAuthenticated === null) {
    return (
      <div className="admin-loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading Deepmind Control Center...</p>
        <style jsx>{`
          .admin-loading-screen {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background: #060913;
            color: #94a3b8;
            gap: 1rem;
            font-family: 'Space Grotesk', sans-serif;
          }
          .loading-spinner {
            width: 32px;
            height: 32px;
            border: 3px solid rgba(255, 255, 255, 0.1);
            border-top-color: #00d4ff;
            border-radius: 50%;
            animation: spin 0.6s linear infinite;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AdminLogin onSuccess={handleLoginSuccess} />;
  }

  return <AdminLayout onLogout={handleLogout} />;
}
