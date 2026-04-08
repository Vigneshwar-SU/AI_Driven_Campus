# Smart Campus AI Platform - API Documentation

Complete reference for all API endpoints, request/response formats, and authentication.

## Table of Contents
1. [Authentication](#authentication)
2. [User Management](#user-management)
3. [Task Management](#task-management)
4. [Attendance Management](#attendance-management)
5. [Analytics](#analytics)
6. [Error Handling](#error-handling)

## Authentication

### JWT Token Flow

All authenticated endpoints require a valid JWT token in the `Authorization` header:

```
Authorization: Bearer <access_token>
```

### Login Endpoint

**`POST /api/auth/login/`**

Authenticate user and receive JWT tokens.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```

**Example with cURL:**
```bash
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Token Refresh

**`POST /api/token/refresh/`**

Get new access token using refresh token.

**Request:**
```json
{
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```

**Response (200 OK):**
```json
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..."
}
```

## User Management

### Register User

**`POST /api/auth/users/register/`**

Create a new user account.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "password2": "password123",
  "role": "student"
}
```

**Parameters:**
- `name` (string, required): Full name
- `email` (string, required): Unique email address
- `password` (string, required): Password (min 8 characters)
- `password2` (string, required): Password confirmation
- `role` (string, optional): `student`, `staff`, or `admin` (default: `student`)

**Response (201 Created):**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "email": "john@example.com",
    "name": "John Doe",
    "role": "student",
    "phone": null,
    "bio": null,
    "avatar": null,
    "is_active": true,
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z"
  }
}
```

**Error Response (400 Bad Request):**
```json
{
  "email": ["A user with this email already exists."],
  "password": ["Passwords do not match."]
}
```

### Get Current User Profile

**`GET /api/auth/users/profile/`**

Retrieve current authenticated user's profile.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "id": 1,
  "email": "john@example.com",
  "name": "John Doe",
  "role": "student",
  "phone": "+1234567890",
  "bio": "Computer Science Student",
  "avatar": "http://localhost:8000/media/avatars/john.jpg",
  "is_active": true,
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T11:00:00Z"
}
```

### Update User Profile

**`PATCH /api/auth/users/profile_update/`**

Update current user's profile information.

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request:**
```json
{
  "name": "John Updated",
  "phone": "+1234567890",
  "bio": "Updated bio"
}
```

**Response (200 OK):**
```json
{
  "message": "Profile updated successfully",
  "user": {
    "id": 1,
    "name": "John Updated",
    "phone": "+1234567890",
    "bio": "Updated bio",
    "avatar": null
  }
}
```

### List All Users (Admin Only)

**`GET /api/auth/users/list_users/`**

Get list of all users (admin only).

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "email": "john@example.com",
    "name": "John Doe",
    "role": "student",
    "is_active": true,
    "created_at": "2024-01-15T10:30:00Z"
  },
  {
    "id": 2,
    "email": "jane@example.com",
    "name": "Jane Smith",
    "role": "staff",
    "is_active": true,
    "created_at": "2024-01-15T11:00:00Z"
  }
]
```

## Task Management

### Get My Tasks

**`GET /api/tasks/tasks/my_tasks/`**

Retrieve all tasks assigned to current user.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Query Parameters:**
- `status` (optional): Filter by status (pending, in_progress, completed, cancelled)
- `priority` (optional): Filter by priority (low, medium, high, urgent)
- `page` (optional): Page number (default: 1)

**Response (200 OK):**
```json
{
  "count": 2,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "title": "Complete Project",
      "description": "Finish the Python project",
      "status": "in_progress",
      "priority": "high",
      "assigned_to": 1,
      "assigned_to_user": {
        "id": 1,
        "name": "John Doe",
        "email": "john@example.com"
      },
      "created_by": 2,
      "due_date": "2024-01-20T10:00:00Z",
      "is_overdue": false,
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T11:00:00Z"
    }
  ]
}
```

### Get Pending Tasks

**`GET /api/tasks/tasks/pending_tasks/`**

Get all pending tasks for current user.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "results": [
    {
      "id": 1,
      "title": "Submit Assignment",
      "description": "Submit completed assignment",
      "status": "pending",
      "priority": "medium",
      ...
    }
  ]
}
```

### Create Task

**`POST /api/tasks/tasks/`**

Create a new task.

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request:**
```json
{
  "title": "Complete Assignment",
  "description": "Submit Python project",
  "assigned_to": 2,
  "status": "pending",
  "priority": "high",
  "due_date": "2024-01-20T10:00:00Z"
}
```

**Parameters:**
- `title` (string, required): Task title
- `description` (string, required): Detailed description
- `assigned_to` (integer, required): User ID to assign task to
- `status` (string, optional): pending, in_progress, completed, cancelled
- `priority` (string, optional): low, medium, high, urgent
- `due_date` (datetime, required): Task deadline

**Response (201 Created):**
```json
{
  "id": 1,
  "title": "Complete Assignment",
  "description": "Submit Python project",
  "status": "pending",
  "priority": "high",
  "assigned_to": 2,
  "created_by": 1,
  "due_date": "2024-01-20T10:00:00Z",
  "is_overdue": false,
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T10:30:00Z"
}
```

### Update Task

**`PATCH /api/tasks/tasks/{id}/`**

Update an existing task.

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request:**
```json
{
  "status": "in_progress",
  "priority": "medium"
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "title": "Complete Assignment",
  "status": "in_progress",
  "priority": "medium",
  ...
}
```

### Update Task Status

**`PATCH /api/tasks/tasks/{id}/update_status/`**

Quick update of task status.

**Request:**
```json
{
  "status": "completed"
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "status": "completed",
  ...
}
```

### Delete Task

**`DELETE /api/tasks/tasks/{id}/`**

Delete a task.

**Response (204 No Content)**

## Attendance Management

### Mark Attendance

**`POST /api/tasks/attendance/mark_attendance/`**

Mark attendance for a user.

**Headers:**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Request:**
```json
{
  "user": 1,
  "date": "2024-01-15",
  "status": "present",
  "notes": "Regular attendance"
}
```

**Parameters:**
- `user` (integer): User ID
- `date` (date): Attendance date (YYYY-MM-DD)
- `status` (string): present, absent, late, excused
- `notes` (string, optional): Additional notes

**Response (201 Created):**
```json
{
  "id": 1,
  "user": 1,
  "user_name": "John Doe",
  "user_email": "john@example.com",
  "date": "2024-01-15",
  "status": "present",
  "notes": "Regular attendance",
  "created_at": "2024-01-15T10:30:00Z"
}
```

### Get My Attendance

**`GET /api/tasks/attendance/my_attendance/`**

Get attendance records for current user.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "results": [
    {
      "id": 1,
      "user": 1,
      "user_name": "John Doe",
      "date": "2024-01-15",
      "status": "present",
      "notes": null,
      "created_at": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Get All Attendance (Admin/Staff Only)

**`GET /api/tasks/attendance/`**

Get all attendance records.

**Query Parameters:**
- `user` (optional): Filter by user ID
- `status` (optional): Filter by status
- `date` (optional): Filter by date

**Response (200 OK):**
```json
{
  "results": [...]
}
```

## Analytics

### Get My Analytics

**`GET /api/analytics/user-analytics/my_analytics/`**

Get current user's analytics.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
{
  "id": 1,
  "user": 1,
  "user_name": "John Doe",
  "user_email": "john@example.com",
  "total_tasks": 10,
  "completed_tasks": 7,
  "pending_tasks": 3,
  "attendance_rate": 92.5,
  "last_updated": "2024-01-15T11:00:00Z"
}
```

### Get Class Analytics (Admin Only)

**`GET /api/analytics/user-analytics/class_analytics/`**

Get analytics for all users.

**Headers:**
```
Authorization: Bearer <access_token>
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "user": 1,
    "user_name": "John Doe",
    "total_tasks": 10,
    "completed_tasks": 7,
    "pending_tasks": 3,
    "attendance_rate": 92.5,
    "last_updated": "2024-01-15T11:00:00Z"
  }
]
```

## Error Handling

### Common HTTP Status Codes

| Code | Meaning | Description |
|------|---------|-------------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 204 | No Content | Request successful, no content to return |
| 400 | Bad Request | Invalid request data |
| 401 | Unauthorized | Authentication required |
| 403 | Forbidden | Permission denied |
| 404 | Not Found | Resource not found |
| 500 | Server Error | Internal server error |

### Error Response Format

**400 Bad Request:**
```json
{
  "field_name": ["Error message 1", "Error message 2"]
}
```

**401 Unauthorized:**
```json
{
  "detail": "Authentication credentials were not provided."
}
```

**403 Forbidden:**
```json
{
  "detail": "You do not have permission to perform this action."
}
```

**404 Not Found:**
```json
{
  "detail": "Not found."
}
```

## Rate Limiting

Currently no rate limiting is implemented. In production, consider:
- 100 requests per minute per API key
- 1000 requests per hour per IP
- Implement using middleware or API gateway

## CORS Headers

Configured origins:
- http://localhost:3000
- http://127.0.0.1:3000

Add production domain in `settings.py`:
```python
CORS_ALLOWED_ORIGINS = [
    'http://localhost:3000',
    'https://yourdomain.com'
]
```

## Testing API Endpoints

### Using cURL

```bash
# Set token
TOKEN="your_access_token"

# Get profile
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:8000/api/auth/users/profile/

# Create task
curl -X POST http://localhost:8000/api/tasks/tasks/ \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Task",
    "description": "Test",
    "assigned_to": 1,
    "due_date": "2024-01-20T10:00:00Z"
  }'
```

### Using Postman

1. Create new request
2. Copy endpoint URL
3. Set Authorization header: `Bearer {token}`
4. Set Content-Type: `application/json`
5. Add request body
6. Send request

---

**Last Updated**: January 2024  
**API Version**: 1.0  
**Base URL**: http://localhost:8000/api
