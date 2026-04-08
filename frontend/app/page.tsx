'use client';

import React, { useEffect } from 'react';
import { isAuthenticated } from '@/lib/authService';

export default function Home() {
  useEffect(() => {
    // Redirect to dashboard if authenticated
    if (isAuthenticated()) {
      window.location.href = '/dashboard';
    } else {
      window.location.href = '/login';
    }
  }, []);

  return (
    <div className="app-container">
      <div className="content">
        <p>Redirecting...</p>
      </div>
    </div>
  );
}
