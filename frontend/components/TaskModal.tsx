'use client';

import React, { useState, useEffect } from 'react';
import { Task } from '@/lib/taskService';
import { getUsers } from '@/lib/userService';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface TaskModalProps {
  task: Task | null;
  onClose: () => void;
  onSubmit: (data: any) => void;
  currentUser: any;
}

export default function TaskModal({ task, onClose, onSubmit, currentUser }: TaskModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
    priority: 'medium',
    due_date: '',
    assigned_to: currentUser?.id || 0
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [users, setUsers] = useState<User[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  // Fetch available users for assignment
  useEffect(() => {
    const fetchUsers = async () => {
      if (currentUser?.role === 'admin' || currentUser?.role === 'staff') {
        setLoadingUsers(true);
        try {
          const data = await getUsers();
          // Handle both array and object with results
          const userList = Array.isArray(data) ? data : (data.results || data);
          setUsers(userList);
        } catch (err) {
          console.error('Failed to fetch users:', err);
        } finally {
          setLoadingUsers(false);
        }
      }
    };

    fetchUsers();
  }, [currentUser]);

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description,
        status: task.status,
        priority: task.priority,
        due_date: task.due_date.split('T')[0],
        assigned_to: task.assigned_to
      });
    }
  }, [task]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required';
    }
    if (!formData.due_date) {
      newErrors.due_date = 'Due date is required';
    }
    if (new Date(formData.due_date) < new Date()) {
      newErrors.due_date = 'Due date must be in the future';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    onSubmit(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'assigned_to' ? parseInt(value) : value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const isStaffOrAdmin = currentUser?.role === 'admin' || currentUser?.role === 'staff';
  const selectedUser = users.find(u => u.id === formData.assigned_to);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '30px',
        maxWidth: '500px',
        width: '90%',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>{task ? 'Edit Task' : 'Create New Task'}</h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: '#7f8c8d'
            }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="title" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Task Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter task title"
              style={{
                width: '100%',
                padding: '10px',
                border: errors.title ? '2px solid #e74c3c' : '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            />
            {errors.title && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.title}</span>}
          </div>

          {/* Description */}
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="description" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description"
              rows={4}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '14px',
                boxSizing: 'border-box',
                fontFamily: 'inherit'
              }}
            />
          </div>

          {/* Status */}
          <div style={{ marginBottom: '15px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label htmlFor="status" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                Status
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  fontSize: '14px'
                }}
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            {/* Priority */}
            <div>
              <label htmlFor="priority" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  fontSize: '14px'
                }}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>

          {/* Due Date */}
          <div style={{ marginBottom: '15px' }}>
            <label htmlFor="due_date" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Due Date *
            </label>
            <input
              type="date"
              id="due_date"
              name="due_date"
              value={formData.due_date}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '10px',
                border: errors.due_date ? '2px solid #e74c3c' : '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            />
            {errors.due_date && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.due_date}</span>}
          </div>

          {/* Assigned To - Staff/Admin Only */}
          {isStaffOrAdmin && (
            <div style={{ marginBottom: '20px' }}>
              <label htmlFor="assigned_to" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                Assign To Student
              </label>
              {loadingUsers ? (
                <div style={{ padding: '10px', color: '#7f8c8d' }}>Loading users...</div>
              ) : (
                <select
                  id="assigned_to"
                  name="assigned_to"
                  value={formData.assigned_to}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '10px',
                    border: '1px solid #ddd',
                    borderRadius: '5px',
                    fontSize: '14px'
                  }}
                >
                  <option value="">-- Select Student --</option>
                  {users.map(user => (
                    <option key={user.id} value={user.id}>
                      {user.name} ({user.email})
                    </option>
                  ))}
                </select>
              )}
              {selectedUser && (
                <small style={{ color: '#27ae60', display: 'block', marginTop: '5px' }}>
                  ✓ Assigned to: {selectedUser.name}
                </small>
              )}
            </div>
          )}

          {/* Current User Info - Non-staff */}
          {!isStaffOrAdmin && (
            <div style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#ecf0f1', borderRadius: '5px' }}>
              <small style={{ color: '#7f8c8d' }}>
                Task will be assigned to you: <strong>{currentUser?.name}</strong>
              </small>
            </div>
          )}

          {/* Buttons */}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '10px 20px',
                border: '1px solid #bdc3c7',
                borderRadius: '5px',
                backgroundColor: 'white',
                color: '#2c3e50',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                padding: '10px 20px',
                border: 'none',
                borderRadius: '5px',
                backgroundColor: '#3498db',
                color: 'white',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold'
              }}
            >
              {task ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
