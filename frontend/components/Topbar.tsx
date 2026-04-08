'use client';

import React, { useState } from 'react';
import { logoutUser } from '@/lib/authService';

interface User {
  name?: string;
  email?: string;
  role?: string;
}

export default function Topbar({ user }: { user: User | null }) {
  const handleLogout = () => {
    logoutUser();
    window.location.href = '/login';
  };

  return (
    <div className="topbar">
      <div>
        <h2>Smart Campus AI Platform</h2>
      </div>
      <div className="flex-between" style={{ gap: '20px' }}>
        <div>
          {user && (
            <span>
              {user.name} ({user.role})
            </span>
          )}
        </div>
        <button onClick={handleLogout} className="btn btn-secondary">
          Logout
        </button>
      </div>
    </div>
  );
}
