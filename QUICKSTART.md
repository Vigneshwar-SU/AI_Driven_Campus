# Smart Campus AI Platform - Quick Start Guide

## 🚀 5-Minute Setup (For Experienced Developers)

### Prerequisites
- Python 3.10+, Node.js 18+, PostgreSQL 14+

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Create .env file with PostgreSQL credentials
cp .env.example .env

# Setup database
psql -U postgres -c "CREATE DATABASE smart_campus;"
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

### Access
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- Admin: http://localhost:8000/admin

---

## 📋 Features

✅ **User Management**
- Custom user model with roles (Student, Staff, Admin)
- JWT-based authentication
- User profiles and role-based access

✅ **Task Management**
- Create, assign, and track tasks
- Priority levels and status tracking
- Task filtering and search

✅ **Attendance System**
- Mark and track attendance
- Attendance statistics
- Absence tracking

✅ **Analytics & Reporting**
- User performance analytics
- Task completion statistics
- Attendance reports

✅ **AI Services**
- Face recognition for attendance (placeholder)
- Performance prediction (placeholder)
- Extensible ML module

---

## 📁 Project Structure

```
smart-campus/
├── frontend/          Next.js application
├── backend/           Django REST API
├── ai-services/       Python ML modules
└── docs/              Documentation
```

---

## 🔧 Tech Stack

**Frontend:** Next.js 14 + TypeScript + Axios  
**Backend:** Django 4.2 + DRF + PostgreSQL  
**AI:** Python + scikit-learn + OpenCV  
**Auth:** JWT (djangorestframework-simplejwt)

---

## 📖 Documentation

- **[SETUP.md](docs/SETUP.md)** - Detailed setup instructions
- **[API.md](docs/API.md)** - Complete API reference
- **[README.md](README.md)** - Full documentation

---

## 🧪 Test Credentials

After creating superuser, login with:
- **Email:** admin@example.com (or your superuser email)
- **Password:** (your superuser password)

Or register a new account from the register page.

---

## 🛠️ Common Commands

**Backend:**
```bash
python manage.py migrate        # Apply database migrations
python manage.py createsuperuser # Create admin user
python manage.py runserver      # Start development server
python manage.py test           # Run tests
```

**Frontend:**
```bash
npm install                     # Install dependencies
npm run dev                     # Start development server
npm run build                   # Build production bundle
npm run lint                    # Run linter
```

---

## 🔑 Environment Variables

### Backend (.env)
```
SECRET_KEY=your-secret-key
DEBUG=True
DB_NAME=smart_campus
DB_USER=postgres
DB_PASSWORD=postgres
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

---

## 📞 Troubleshooting

**Port already in use?**
```bash
# Change port
python manage.py runserver 8001
```

**Database connection error?**
```bash
# Verify database exists
psql -U postgres -l
```

**API connection error?**
```bash
# Check CORS settings and API URL
# Backend: CORS_ALLOWED_ORIGINS in .env
# Frontend: NEXT_PUBLIC_API_URL in .env.local
```

---

## 🚀 Next Steps

1. ✅ Complete setup (see SETUP.md)
2. ✅ Explore admin panel at http://localhost:8000/admin
3. ✅ Test API endpoints with Postman
4. ✅ Create test data
5. ✅ Customize frontend UI
6. ✅ Deploy to production

---

## 📚 Learn More

- [Django Documentation](https://docs.djangoproject.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [JWT Documentation](https://tools.ietf.org/html/rfc7519)

---

**Version:** 1.0.0  
**Last Updated:** January 2024  
**Status:** Production-Ready ✅
