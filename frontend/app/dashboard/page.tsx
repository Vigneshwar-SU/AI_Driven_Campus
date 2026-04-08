'use client';

import React, { useState, useEffect } from 'react';
import { getCurrentUser, isAuthenticated } from '@/lib/authService';
import { getMyTasks } from '@/lib/taskService';
import { getMyAnalytics } from '@/lib/analyticsService';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';
import Link from 'next/link';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface Task {
  id: number;
  title: string;
  status: string;
  priority: string;
  due_date: string;
  description: string;
  is_overdue: boolean;
}

interface Analytics {
  total_tasks: number;
  completed_tasks: number;
  pending_tasks: number;
  attendance_rate: number;
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check authentication
    if (!isAuthenticated()) {
      window.location.href = '/login';
      return;
    }

    // Fetch user data
    const fetchData = async () => {
      try {
        const userData = await getCurrentUser();
        setUser(userData.user || userData);

        const tasksData = await getMyTasks();
        setTasks((tasksData.results || tasksData).slice(0, 10));

        const analyticsData = await getMyAnalytics();
        setAnalytics(analyticsData);
      } catch (err: any) {
        setError(err.message || 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', marginTop: '100px' }}>
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  // Calculate completion percentage
  const completionPercentage = analytics && analytics.total_tasks > 0
    ? Math.round((analytics.completed_tasks / analytics.total_tasks) * 100)
    : 0;

  // Get overdue tasks count
  const overdueTasks = tasks.filter(t => t.is_overdue && t.status !== 'completed').length;

  // Get high priority tasks
  const highPriorityTasks = tasks.filter(t => (t.priority === 'high' || t.priority === 'urgent') && t.status !== 'completed').length;

  return (
    <div className="app-container">
      <Sidebar user={user} />
      <div className="main-content">
        <Topbar user={user} />
        <div className="content">
          {/* Welcome Header */}
          <div style={{ marginBottom: '30px' }}>
            <h1 style={{ fontSize: '32px', marginBottom: '5px' }}>Welcome back, {user?.name}! 👋</h1>
            <p style={{ color: '#7f8c8d', fontSize: '16px' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          {/* Main Analytics Cards */}
          {analytics && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
              {/* Total Tasks Card */}
              <div className="card" style={{ borderLeft: '4px solid #3498db' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <p style={{ color: '#7f8c8d', fontSize: '13px', margin: '0 0 10px 0' }}>TOTAL TASKS</p>
                    <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#3498db' }}>
                      {analytics.total_tasks}
                    </div>
                  </div>
                  <div style={{ fontSize: '40px' }}>📋</div>
                </div>
                <p style={{ color: '#95a5a6', fontSize: '12px', margin: '10px 0 0 0' }}>
                  All tasks assigned to you
                </p>
              </div>

              {/* Completed Tasks Card */}
              <div className="card" style={{ borderLeft: '4px solid #27ae60' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <p style={{ color: '#7f8c8d', fontSize: '13px', margin: '0 0 10px 0' }}>COMPLETED</p>
                    <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#27ae60' }}>
                      {analytics.completed_tasks}
                    </div>
                    <p style={{ color: '#27ae60', fontSize: '12px', margin: '5px 0 0 0', fontWeight: 'bold' }}>
                      {completionPercentage}% Complete
                    </p>
                  </div>
                  <div style={{ fontSize: '40px' }}>✓</div>
                </div>
              </div>

              {/* Pending Tasks Card */}
              <div className="card" style={{ borderLeft: '4px solid #f39c12' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <p style={{ color: '#7f8c8d', fontSize: '13px', margin: '0 0 10px 0' }}>PENDING</p>
                    <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#f39c12' }}>
                      {analytics.pending_tasks}
                    </div>
                  </div>
                  <div style={{ fontSize: '40px' }}>⏳</div>
                </div>
                <p style={{ color: '#95a5a6', fontSize: '12px', margin: '10px 0 0 0' }}>
                  Awaiting your action
                </p>
              </div>

              {/* Attendance Card */}
              <div className="card" style={{ borderLeft: '4px solid #9b59b6' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <p style={{ color: '#7f8c8d', fontSize: '13px', margin: '0 0 10px 0' }}>ATTENDANCE</p>
                    <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#9b59b6' }}>
                      {Math.round(analytics.attendance_rate)}%
                    </div>
                  </div>
                  <div style={{ fontSize: '40px' }}>📊</div>
                </div>
                <p style={{ color: '#95a5a6', fontSize: '12px', margin: '10px 0 0 0' }}>
                  Current attendance rate
                </p>
              </div>
            </div>
          )}

          {/* Alert Messages */}
          {overdueTasks > 0 && (
            <div className="alert" style={{ backgroundColor: '#fff3cd', borderColor: '#ffc107', color: '#856404', marginBottom: '20px' }}>
              ⚠️ You have <strong>{overdueTasks} overdue task{overdueTasks !== 1 ? 's' : ''}</strong>. Please review and update them.
            </div>
          )}

          {highPriorityTasks > 0 && (
            <div className="alert" style={{ backgroundColor: '#f8d7da', borderColor: '#dc3545', color: '#721c24', marginBottom: '20px' }}>
              🔴 <strong>{highPriorityTasks} high-priority task{highPriorityTasks !== 1 ? 's' : ''}</strong> require immediate attention.
            </div>
          )}

          {/* Progress Bar */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <h3 style={{ marginBottom: '15px' }}>Overall Progress</h3>
            <div style={{
              width: '100%',
              height: '30px',
              backgroundColor: '#ecf0f1',
              borderRadius: '15px',
              overflow: 'hidden',
              marginBottom: '10px'
            }}>
              <div style={{
                width: `${completionPercentage}%`,
                height: '100%',
                backgroundColor: `${completionPercentage >= 75 ? '#27ae60' : completionPercentage >= 50 ? '#f39c12' : '#e74c3c'}`,
                transition: 'width 0.3s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '12px'
              }}>
                {completionPercentage > 10 && `${completionPercentage}%`}
              </div>
            </div>
            <p style={{ color: '#7f8c8d', fontSize: '12px' }}>
              {analytics?.completed_tasks} of {analytics?.total_tasks} tasks completed
            </p>
          </div>

          {/* Recent Tasks Section */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 className="card-title" style={{ marginBottom: 0 }}>Recent Tasks</h2>
              <Link href="/tasks" style={{ color: '#3498db', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold' }}>
                View All →
              </Link>
            </div>

            {tasks.length > 0 ? (
              <div style={{ overflowX: 'auto' }}>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Task</th>
                      <th>Status</th>
                      <th>Priority</th>
                      <th>Due Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tasks.slice(0, 6).map((task) => (
                      <tr key={task.id} style={{
                        backgroundColor: task.status === 'completed' ? '#f0f0f0' : 'transparent'
                      }}>
                        <td>
                          <div style={{ fontWeight: '500' }}>{task.title}</div>
                          <div style={{ fontSize: '12px', color: '#7f8c8d', marginTop: '2px' }}>
                            {task.description?.substring(0, 50)}
                          </div>
                        </td>
                        <td>
                          <span className={`badge badge-${getBadgeClass(task.status)}`}>
                            {task.status.replace('_', ' ').toUpperCase()}
                          </span>
                        </td>
                        <td>
                          <span className={`badge badge-${getPriorityClass(task.priority)}`}>
                            {task.priority.toUpperCase()}
                          </span>
                        </td>
                        <td>
                          <div>{new Date(task.due_date).toLocaleDateString()}</div>
                          {task.is_overdue && task.status !== 'completed' && (
                            <div style={{ color: '#e74c3c', fontSize: '11px', fontWeight: 'bold', marginTop: '2px' }}>
                              ⚠️ OVERDUE
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
                No tasks assigned yet. 
                <Link href="/tasks" style={{ color: '#3498db', marginLeft: '5px' }}>Create one now</Link>
              </p>
            )}
          </div>

          {/* Quick Stats Cards - Bottom Row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '30px' }}>
            {/* Completion Rate */}
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>📈</div>
              <p style={{ color: '#7f8c8d', fontSize: '12px', margin: '0 0 8px 0' }}>COMPLETION RATE</p>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#27ae60' }}>
                {completionPercentage}%
              </div>
            </div>

            {/* Overdue Tasks */}
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>⚠️</div>
              <p style={{ color: '#7f8c8d', fontSize: '12px', margin: '0 0 8px 0' }}>OVERDUE TASKS</p>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: overdueTasks > 0 ? '#e74c3c' : '#27ae60' }}>
                {overdueTasks}
              </div>
            </div>

            {/* High Priority */}
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>🔴</div>
              <p style={{ color: '#7f8c8d', fontSize: '12px', margin: '0 0 8px 0' }}>HIGH PRIORITY</p>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: highPriorityTasks > 0 ? '#e67e22' : '#27ae60' }}>
                {highPriorityTasks}
              </div>
            </div>

            {/* Attendance Trend */}
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>📅</div>
              <p style={{ color: '#7f8c8d', fontSize: '12px', margin: '0 0 8px 0' }}>ATTENDANCE</p>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#9b59b6' }}>
                {Math.round(analytics?.attendance_rate || 0)}%
              </div>
            </div>
          </div>

          {/* Quick Links Section */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '30px', marginBottom: '20px' }}>
            <Link href="/tasks" style={{ textDecoration: 'none' }}>
              <div className="quick-link-card">
                <div style={{ fontSize: '32px', marginBottom: '10px' }}>✓</div>
                <p style={{ color: '#2c3e50', fontWeight: 'bold', margin: 0 }}>Manage Tasks</p>
              </div>
            </Link>

            <Link href="/attendance" style={{ textDecoration: 'none' }}>
              <div className="quick-link-card">
                <div style={{ fontSize: '32px', marginBottom: '10px' }}>📋</div>
                <p style={{ color: '#2c3e50', fontWeight: 'bold', margin: 0 }}>Check Attendance</p>
              </div>
            </Link>

            <Link href="/profile" style={{ textDecoration: 'none' }}>
              <div className="quick-link-card">
                <div style={{ fontSize: '32px', marginBottom: '10px' }}>👤</div>
                <p style={{ color: '#2c3e50', fontWeight: 'bold', margin: 0 }}>View Profile</p>
              </div>
            </Link>

            {user?.role === 'admin' && (
              <Link href="/admin/users" style={{ textDecoration: 'none' }}>
                <div className="quick-link-card">
                  <div style={{ fontSize: '32px', marginBottom: '10px' }}>👥</div>
                  <p style={{ color: '#2c3e50', fontWeight: 'bold', margin: 0 }}>Manage Users</p>
                </div>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function getBadgeClass(status: string): string {
  switch (status) {
    case 'completed':
      return 'success';
    case 'in_progress':
      return 'info';
    case 'pending':
      return 'warning';
    case 'cancelled':
      return 'danger';
    default:
      return 'info';
  }
}

function getPriorityClass(priority: string): string {
  switch (priority) {
    case 'urgent':
      return 'danger';
    case 'high':
      return 'warning';
    case 'medium':
      return 'info';
    case 'low':
      return 'success';
    default:
      return 'info';
  }
}
