'use client';

import React from 'react';
import Link from 'next/link';
import { getRoleIcon, getRoleLabel, UserRole } from '@/lib/rolePermissions';

interface User {
  role?: UserRole;
  name?: string;
  email?: string;
}

export default function Sidebar({ user }: { user: User | null }) {
  const userRole = (user?.role || 'student') as UserRole;
  const isAdmin = userRole === 'admin';
  const isStaff = userRole === 'staff';
  const isStudent = userRole === 'student';

  return (
    <div className="sidebar">
      {/* User Info */}
      <div style={{ marginBottom: '30px', paddingBottom: '15px', borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
        <div style={{ fontSize: '28px', marginBottom: '10px' }}>
          {getRoleIcon(userRole)}
        </div>
        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', margin: '0 0 5px 0' }}>{getRoleLabel(userRole)}</p>
        <p style={{ fontSize: '14px', fontWeight: 'bold', margin: '0' }}>{user?.name || 'User'}</p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '16px', textTransform: 'uppercase', letterSpacing: '1px', color: 'rgba(255,255,255,0.7)' }}>Menu</h2>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* Common for all roles */}
        <Link href="/dashboard" style={{ color: 'white', textDecoration: 'none', padding: '10px', borderRadius: '5px', transition: 'all 0.3s' }} className="sidebar-link">
          📊 Dashboard
        </Link>

        {/* Student Menu Items */}
        {isStudent && (
          <>
            <Link href="/tasks" style={{ color: 'white', textDecoration: 'none', padding: '10px', borderRadius: '5px', transition: 'all 0.3s' }} className="sidebar-link">
              ✓ My Tasks
            </Link>
            <Link href="/attendance" style={{ color: 'white', textDecoration: 'none', padding: '10px', borderRadius: '5px', transition: 'all 0.3s' }} className="sidebar-link">
              📋 My Attendance
            </Link>
          </>
        )}

        {/* Staff Menu Items */}
        {isStaff && (
          <>
            <Link href="/tasks" style={{ color: 'white', textDecoration: 'none', padding: '10px', borderRadius: '5px', transition: 'all 0.3s' }} className="sidebar-link">
              ✓ Task Management
            </Link>
            <Link href="/attendance" style={{ color: 'white', textDecoration: 'none', padding: '10px', borderRadius: '5px', transition: 'all 0.3s' }} className="sidebar-link">
              📋 Attendance Management
            </Link>
            <Link href="/staff/reports" style={{ color: 'white', textDecoration: 'none', padding: '10px', borderRadius: '5px', transition: 'all 0.3s' }} className="sidebar-link">
              📈 Reports
            </Link>
          </>
        )}

        {/* Admin Menu Items */}
        {isAdmin && (
          <>
            <Link href="/tasks" style={{ color: 'white', textDecoration: 'none', padding: '10px', borderRadius: '5px', transition: 'all 0.3s' }} className="sidebar-link">
              ✓ All Tasks
            </Link>
            <Link href="/attendance" style={{ color: 'white', textDecoration: 'none', padding: '10px', borderRadius: '5px', transition: 'all 0.3s' }} className="sidebar-link">
              📋 All Attendance
            </Link>
            
            <hr style={{ borderColor: 'rgba(255,255,255,0.2)', margin: '20px 0' }} />

            <Link href="/admin/users" style={{ color: 'white', textDecoration: 'none', padding: '10px', borderRadius: '5px', transition: 'all 0.3s' }} className="sidebar-link">
              👥 Manage Users
            </Link>
            <Link href="/admin/staff" style={{ color: 'white', textDecoration: 'none', padding: '10px', borderRadius: '5px', transition: 'all 0.3s' }} className="sidebar-link">
              👨‍🏫 Manage Staff
            </Link>
            <Link href="/admin/reports" style={{ color: 'white', textDecoration: 'none', padding: '10px', borderRadius: '5px', transition: 'all 0.3s' }} className="sidebar-link">
              📊 System Reports
            </Link>
            <Link href="/admin/settings" style={{ color: 'white', textDecoration: 'none', padding: '10px', borderRadius: '5px', transition: 'all 0.3s' }} className="sidebar-link">
              ⚙️ Settings
            </Link>
          </>
        )}

        <hr style={{ borderColor: 'rgba(255,255,255,0.2)', margin: '20px 0' }} />

        <Link href="/profile" style={{ color: 'white', textDecoration: 'none', padding: '10px', borderRadius: '5px', transition: 'all 0.3s' }} className="sidebar-link">
          👤 My Profile
        </Link>
      </nav>

      <style>{`
        .sidebar-link:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }
      `}</style>
    </div>
  );
}
