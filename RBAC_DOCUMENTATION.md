# Role-Based Access Control (RBAC) Documentation

## Overview
Your Smart Campus AI Platform now has a comprehensive role-based access control system with three distinct roles:
- **Admin** 👨‍💼
- **Staff** 👨‍🏫  
- **Student** 👨‍🎓

---

## Role Permissions Summary

### 1. **ADMIN** 👨‍💼
**Full System Control**

#### Permissions:
- ✅ Create tasks
- ✅ Edit/Delete any task
- ✅ Assign tasks to students
- ✅ View all tasks
- ✅ View all attendance
- ✅ Manage attendance records
- ✅ View system analytics & reports
- ✅ Manage all users
- ✅ Manage staff members
- ✅ Access system settings

#### Portal Access:
- 📊 Dashboard (all statistics)
- ✓ All Tasks
- 📋 All Attendance
- 👥 Manage Users
- 👨‍🏫 Manage Staff
- 📊 System Reports
- ⚙️ Settings

---

### 2. **STAFF** 👨‍🏫
**Task & Attendance Management**

#### Permissions:
- ✅ Create tasks
- ✅ Assign tasks to students
- ✅ Edit tasks they created
- ✅ View all tasks
- ✅ View all attendance
- ✅ Manage attendance records
- ✅ View reports
- ❌ Cannot manage users
- ❌ Cannot delete others' tasks
- ❌ Cannot access system settings

#### Portal Access:
- 📊 Dashboard (class statistics)
- ✓ Task Management (create, assign, track)
- 📋 Attendance Management
- 📈 Reports

---

### 3. **STUDENT** 👨‍🎓
**Personal Task & Attendance Tracking**

#### Permissions:
- ✅ Create personal tasks
- ✅ View own tasks
- ✅ Update task status (mark complete)
- ✅ View own attendance
- ✅ View personal analytics
- ❌ Cannot create tasks for others
- ❌ Cannot assign tasks
- ❌ Cannot manage attendance
- ❌ Cannot manage users

#### Portal Access:
- 📊 Dashboard (my statistics)
- ✓ My Tasks
- 📋 My Attendance
- 👤 My Profile

---

## Implementation Details

### Frontend Components

#### 1. **RoleGuard.tsx**
Protects routes based on user role.
```typescript
<RoleGuard allowedRoles={['admin', 'staff']}>
  <TaskManagement />
</RoleGuard>
```

#### 2. **Sidebar.tsx**
Displays role-specific menu items:
- Different menu based on user role
- Shows user info with role icon
- Role-appropriate navigation links

#### 3. **rolePermissions.ts**
Helper utilities:
- `getRolePermissions()` - Get all permissions for a role
- `hasPermission()` - Check specific permission
- `getRoleLabel()` - Get role name
- `getRoleBadgeColor()` - Get color for UI
- `getRoleIcon()` - Get emoji icon

### Backend Components

#### 1. **core/permissions.py**
Custom DRF permission classes:
- `IsAdmin` - Only admin users
- `IsAdminOrStaff` - Admin or staff users
- `IsStudent` - Only student users
- `CanViewTasks` - View based on role
- `CanManageTasks` - Edit based on role
- `CanCreateTask` - Create permission

#### 2. **Task Visibility**
```
Admin/Staff:   See all tasks
Student:       See only their assigned tasks
```

#### 3. **API Endpoints**
- `/api/auth/users/list_users/` - Admin & Staff only
- `/api/tasks/tasks/` - Filtered by role
- `/api/tasks/tasks/my_tasks/` - Assigned to user
- Admin endpoints - Admin only

---

## User Workflows

### Admin Workflow
1. Log in as Admin
2. Navigate to **Manage Users** → Create/approve accounts
3. Go to **Task Management** → Create tasks and assign to staff
4. View **System Reports** → Monitor overall performance
5. Access **Settings** → Configure system

### Staff Workflow
1. Log in as Staff
2. Go to **Task Management** → Create tasks for students
3. Select students from dropdown in task creation
4. Track task completion in Task Management
5. Manage **Attendance** → Mark present/absent
6. View **Reports** → See class performance

### Student Workflow
1. Log in as Student
2. View **Dashboard** → See task overview
3. Go to **My Tasks** → See assigned tasks
4. Update task status → Mark tasks as in-progress/complete
5. Check **My Attendance** → View attendance record
6. Manage **Profile** → Update personal info

---

## Database Constraints

### User Model
```python
ROLE_CHOICES = (
    ('student', 'Student'),
    ('staff', 'Staff'),
    ('admin', 'Administrator'),
)
```

### API Filtering
The system automatically filters data based on user role:
- **Admin**: No filtering (see all)
- **Staff**: Can assign to any student
- **Student**: Can only see own tasks

---

## Security Features

✅ **JWT Authentication** - Token-based secure access
✅ **Role-Based Permissions** - Backend permission checks
✅ **Route Guards** - Frontend route protection
✅ **API Filtering** - Data filtered at API level
✅ **Task Isolation** - Students only see their tasks
✅ **Permission Validation** - Every action is validated

---

## How to Test

### Test as Admin
1. Create superuser: `admin@gmail.com / admin123`
2. Create a **Staff member** - Set role to `staff`
3. Create a **Student** - Set role to `student`
4. Log in as admin → Access all features

### Test as Staff
1. Create or use staff account
2. Create a task → See student dropdown
3. Assign to a student
4. Verify student receives the task

### Test as Student
1. Log in as student account
2. Watch dashboard → Shows only your tasks
3. Can update task status only
4. Cannot access admin/staff features

---

## Future Enhancements

- 📋 Role-based report generation
- 🔔 Permission-based notifications
- 📊 Role-specific dashboards
- 🎓 Department-based access
- 👥 Group/Class management
- ⏰ Time-based access restrictions

