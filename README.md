# Smart Campus AI Platform

A production-ready full-stack web application for managing a smart campus system with AI integration.

## Project Overview

SmartCampus is an intelligent campus management platform that provides:

- **User Management**: Custom user roles (Student, Staff, Admin) with JWT authentication
- **Task Management**: Create, assign, and track tasks with priorities and deadlines
- **Attendance Tracking**: Record and analyze attendance patterns
- **Analytics & Reporting**: Performance prediction and campus-wide analytics
- **AI Services**: Face recognition for attendance and ML-based performance prediction

## Technology Stack

### Frontend
- **Next.js 14** with TypeScript
- **Axios** for API communication
- **CSS** for styling (no external UI library for simplicity)

### Backend
- **Django 4.2** with Django REST Framework
- **PostgreSQL** database
- **JWT Authentication** via djangorestframework-simplejwt
- **CORS** enabled for frontend communication

### AI Services
- **Python** with scikit-learn, OpenCV
- **Face Recognition** module
- **Performance Prediction** model

## Project Structure

```
smart-campus/
├── frontend/                    # Next.js application
│   ├── app/                    # App Router pages
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page (redirect)
│   │   ├── login/              # Auth pages
│   │   ├── register/
│   │   └── dashboard/          # Dashboard
│   ├── components/             # Reusable components
│   │   ├── Sidebar.tsx
│   │   └── Topbar.tsx
│   ├── lib/                    # API services
│   │   ├── apiClient.ts        # Axios configuration
│   │   ├── authService.ts      # Authentication
│   │   ├── taskService.ts      # Task operations
│   │   └── analyticsService.ts # Analytics
│   ├── public/                 # Static files
│   ├── app/globals.css         # Global styles
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   └── .env.example
│
├── backend/                    # Django project
│   ├── manage.py
│   ├── core/                   # Project settings
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   ├── users/                  # User management app
│   │   ├── models.py           # CustomUser model
│   │   ├── views.py            # API views
│   │   ├── serializers.py
│   │   ├── admin.py
│   │   └── urls.py
│   ├── tasks/                  # Task management app
│   │   ├── models.py           # Task, Attendance models
│   │   ├── views.py
│   │   ├── serializers.py
│   │   ├── admin.py
│   │   └── urls.py
│   ├── analytics/              # Analytics app
│   │   ├── models.py           # UserAnalytics model
│   │   ├── views.py
│   │   ├── serializers.py
│   │   ├── admin.py
│   │   └── urls.py
│   ├── requirements.txt
│   └── .env.example
│
├── ai-services/                # Python ML modules
│   ├── __init__.py
│   ├── face_recognition.py    # Face recognition & attendance
│   ├── performance_model.py   # ML performance prediction
│   ├── requirements.txt
│   └── .env.example
│
├── docs/                       # Documentation
│   ├── API.md                 # API specification
│   ├── SETUP.md               # Setup instructions
│   ├── DEPLOYMENT.md          # Production deployment
│   └── ARCHITECTURE.md        # System architecture
│
└── README.md                  # This file
```

## Quick Start

### Prerequisites

- Python 3.10+
- Node.js 18+
- PostgreSQL 14+
- Git

### 1. Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Copy environment variables
cp .env.example .env

# Update .env with your database credentials
# DB_NAME=smart_campus
# DB_USER=postgres
# DB_PASSWORD=your_password
# DB_HOST=localhost

# Create database
psql -U postgres -c "CREATE DATABASE smart_campus;"

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Run development server
python manage.py runserver 0.0.0.0:8000
```

### 2. Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Run development server
npm run dev
```

### 3. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api
- **Admin Panel**: http://localhost:8000/admin

### 4. Test Credentials

After creating a superuser:
- **Admin Login**: Use superuser credentials
- **Create Test Users**: Use the register page or admin panel

## API Documentation

### Authentication Endpoints

#### Login
```bash
POST /api/auth/login/

{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

#### Register
```bash
POST /api/auth/users/register/

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "password2": "password123",
  "role": "student"
}
```

### Task Endpoints

#### Get My Tasks
```bash
GET /api/tasks/tasks/my_tasks/

Headers:
Authorization: Bearer {access_token}
```

#### Create Task
```bash
POST /api/tasks/tasks/

Headers:
Authorization: Bearer {access_token}

{
  "title": "Complete Assignment",
  "description": "Submit Python project",
  "assigned_to": 2,
  "status": "pending",
  "priority": "high",
  "due_date": "2024-01-15T10:00:00Z"
}
```

#### Update Task Status
```bash
PATCH /api/tasks/tasks/{id}/update_status/

{
  "status": "completed"
}
```

### Attendance Endpoints

#### Mark Attendance
```bash
POST /api/tasks/attendance/mark_attendance/

{
  "user": 1,
  "date": "2024-01-15",
  "status": "present",
  "notes": "Present"
}
```

#### Get My Attendance
```bash
GET /api/tasks/attendance/my_attendance/
```

### Analytics Endpoints

#### Get My Analytics
```bash
GET /api/analytics/user-analytics/my_analytics/
```

#### Get Class Analytics (Admin Only)
```bash
GET /api/analytics/user-analytics/class_analytics/
```

## Configuration

### Backend Environment Variables

See `backend/.env.example` for all available options:

```
SECRET_KEY=your-secret-key
DEBUG=False
ALLOWED_HOSTS=localhost,127.0.0.1
DB_NAME=smart_campus
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

### Frontend Environment Variables

See `frontend/.env.example`:

```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## Deployment

### Production Checklist

- [ ] Set `DEBUG=False` in backend settings
- [ ] Generate strong `SECRET_KEY`
- [ ] Configure PostgreSQL for production
- [ ] Enable HTTPS/SSL
- [ ] Set appropriate `ALLOWED_HOSTS`
- [ ] Configure CORS for production domain
- [ ] Use environment-based settings
- [ ] Setup database backups
- [ ] Configure logging
- [ ] Deploy with gunicorn/uwsgi

See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed deployment guide.

## Development Guide

### Adding a New App Feature

1. **Backend**: Create models, serializers, views, and URLs
2. **Frontend**: Create service methods and UI components
3. **Testing**: Write tests for both backend and frontend
4. **Documentation**: Update API docs and setup guide

### Database Migrations

```bash
# Create migrations after model changes
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# View migration status
python manage.py showmigrations
```

### Running Tests

```bash
# Backend tests
python manage.py test

# Frontend tests
npm test
```

## AI Services Usage

### Face Recognition for Attendance

```python
from ai_services.face_recognition import detect_and_mark_attendance

result = detect_and_mark_attendance(
    image_path="/path/to/classroom.jpg",
    user_mapping={1: "/face/user1.jpg", 2: "/face/user2.jpg"},
    confidence_threshold=0.85
)

print(result['marked_users'])  # [1, 2, 3]
```

### Performance Prediction

```python
from ai_services.performance_model import predict_student_performance

features = {
    'attendance_rate': 0.92,
    'task_completion_rate': 0.88,
    'average_score': 78.5,
    'assignment_grade': 82.0,
    'participation_score': 0.70
}

result = predict_student_performance(student_id=123, features=features)

print(result['predicted_grade'])   # 'B'
print(result['risk_level'])        # 'low'
```

## Troubleshooting

### Backend Issues

**Database Connection Error**
```
Solution: Ensure PostgreSQL is running and credentials are correct in .env
```

**Port Already in Use**
```bash
# Run on different port
python manage.py runserver 0.0.0.0:8001
```

**Migration Errors**
```bash
# Fresh migration
python manage.py migrate users zero
python manage.py migrate
```

### Frontend Issues

**API Connection Error**
```
Solution: Verify NEXT_PUBLIC_API_URL in .env.local matches backend URL
```

**Build Errors**
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

## Contributing

1. Create feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m 'Add feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Open Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
1. Check existing documentation
2. Review API documentation
3. Check troubleshooting section
4. Open an issue with detailed information

## Roadmap

- [ ] Mobile application
- [ ] Real-time notifications
- [ ] Advanced analytics dashboard
- [ ] Integration with payment systems
- [ ] Video conference integration
- [ ] SMS notifications
- [ ] Email notifications
- [ ] Two-factor authentication

---

**Version**: 1.0.0  
**Last Updated**: January 2024  
**Maintainer**: Smart Campus Development Team
