'use client';

import React from 'react';
import { isAuthenticated, getCurrentUser } from '@/lib/authService';
import { UserRole } from '@/lib/rolePermissions';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
  fallback?: React.ReactNode;
}

/**
 * Component that protects routes based on user role.
 * Redirects to login if not authenticated or to dashboard if unauthorized.
 */
export default function RoleGuard({ children, allowedRoles, fallback }: RoleGuardProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      if (!isAuthenticated()) {
        router.push('/login');
        return;
      }

      try {
        const user = await getCurrentUser();
        const userRole = (user.user?.role || user.role) as UserRole;

        if (allowedRoles.includes(userRole)) {
          setIsAuthorized(true);
        } else {
          // User is authenticated but not authorized for this page
          router.push('/dashboard');
        }
      } catch (err) {
        router.push('/login');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [allowedRoles, router]);

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', marginTop: '100px' }}>
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!isAuthorized) {
    return fallback || (
      <div style={{
        textAlign: 'center',
        marginTop: '100px',
        padding: '20px',
        color: '#e74c3c'
      }}>
        <h2>Access Denied</h2>
        <p>You don't have permission to access this page.</p>
      </div>
    );
  }

  return <>{children}</>;
}
