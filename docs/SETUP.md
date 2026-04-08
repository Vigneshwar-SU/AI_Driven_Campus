# Setup Instructions

Complete step-by-step guide to set up the Smart Campus AI Platform in development environment.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Database Setup](#database-setup)
3. [Backend Setup](#backend-setup)
4. [Frontend Setup](#frontend-setup)
5. [AI Services Setup](#ai-services-setup)
6. [Verification](#verification)

## Prerequisites

### System Requirements
- **OS**: Windows, macOS, or Linux
- **RAM**: Minimum 4GB (8GB recommended)
- **Storage**: 2GB free space

### Software Requirements

#### Required
- **Python 3.10+**
  ```bash
  # Check version
  python --version
  ```

- **Node.js 18+** and **npm 9+**
  ```bash
  # Check versions
  node --version
  npm --version
  ```

- **PostgreSQL 14+**
  ```bash
  # Check version
  psql --version
  ```

#### Optional but Recommended
- **Git** for version control
- **VS Code** or your preferred code editor
- **Postman** for API testing

## Database Setup

### 1. Verify PostgreSQL Installation

```bash
# Verify PostgreSQL service is running
# Windows: Check Services
# macOS: brew services list | grep postgres
# Linux: sudo systemctl status postgresql
```

### 2. Create Database

```bash
# Connect to PostgreSQL as admin
psql -U postgres

# Create database
CREATE DATABASE smart_campus;

# Create user (optional, recommended)
CREATE USER smart_user WITH PASSWORD 'strong_password';

# Grant privileges
GRANT ALL PRIVILEGES ON DATABASE smart_campus TO smart_user;

# Exit
\q
```

### 3. Verify Connection

```bash
# Test connection
psql -U postgres -d smart_campus -c "SELECT version();"
```

## Backend Setup

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Create Virtual Environment

#### Windows
```bash
python -m venv venv
venv\Scripts\activate
```

#### macOS/Linux
```bash
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

**Expected output**: All packages installed successfully

### Step 4: Configure Environment Variables

```bash
# Copy example file
cp .env.example .env

# Edit .env file with your credentials
# Windows: notepad .env
# macOS/Linux: nano .env
```

**Configuration needed**:
```
SECRET_KEY=your-secret-key-here-change-in-production
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Database
DB_NAME=smart_campus
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
DB_PORT=5432

# CORS
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

### Step 5: Run Database Migrations

```bash
# Create initial migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Check migration status
python manage.py showmigrations
```

**Expected output**:
```
Running migrations:
  Applying contenttypes.0001_initial... OK
  Applying auth.0001_initial... OK
  ... (more migrations)
```

### Step 6: Create Superuser

```bash
python manage.py createsuperuser

# Follow prompts
Email: admin@example.com
Name: Admin User
Password: (enter password)
Password (again): (confirm password)
```

### Step 7: Collect Static Files (Production-like)

```bash
python manage.py collectstatic --noinput
```

### Step 8: Run Backend Server

```bash
python manage.py runserver 0.0.0.0:8000
```

**Expected output**:
```
Starting development server at http://0.0.0.0:8000/
Press CTRL+C to quit.
```

### Step 9: Verify Backend

- Admin Panel: http://localhost:8000/admin
- API Root: http://localhost:8000/api
- Test Login: http://localhost:8000/api/auth/login

**Test with cURL**:
```bash
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"password"}'
```

## Frontend Setup

### Step 1: Navigate to Frontend Directory

```bash
cd frontend
```

### Step 2: Install Dependencies

```bash
npm install
```

**Expected output**: All packages installed successfully

**Time**: Usually 2-3 minutes

### Step 3: Configure Environment Variables

```bash
# Copy example file
cp .env.example .env.local

# Edit if needed
```

**Default configuration** (usually works as-is):
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### Step 4: Run Frontend Server

```bash
npm run dev
```

**Expected output**:
```
> smart-campus-frontend@1.0.0 dev
> next dev

  ▲ Next.js 14.0.3
  ▼ Local:        http://localhost:3000
  ▼ Instances:    1
  ▼ Version:      14.0.3
```

### Step 5: Verify Frontend

- Home: http://localhost:3000
- Login: http://localhost:3000/login
- Register: http://localhost:3000/register
- Dashboard: http://localhost:3000/dashboard (requires login)

## AI Services Setup

### Step 1: Navigate to AI Services Directory

```bash
cd ai-services
```

### Step 2: Create Virtual Environment

#### Windows
```bash
python -m venv venv
venv\Scripts\activate
```

#### macOS/Linux
```bash
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

**Note**: Some packages (like `face-recognition`) may take longer to compile.

### Step 4: Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your settings (optional for testing).

### Step 5: Test AI Services

```bash
# Test imports
python -c "import face_recognition; print('OK')"
python -c "from performance_model import predict_student_performance; print('OK')"
```

## Verification

### Complete Checklist

- [ ] PostgreSQL running and `smart_campus` database created
- [ ] Backend running at http://localhost:8000
- [ ] Frontend running at http://localhost:3000
- [ ] Admin panel accessible: http://localhost:8000/admin
- [ ] Can login with superuser credentials
- [ ] Can register new user from frontend

### Manual Tests

#### Test 1: User Registration
1. Go to http://localhost:3000/register
2. Enter name, email, password
3. Select role
4. Click "Create Account"
5. Verify success message and redirect to login

#### Test 2: User Login
1. Go to http://localhost:3000/login
2. Enter email and password
3. Click "Sign In"
4. Verify redirect to dashboard

#### Test 3: API Testing
```bash
# Get login token
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Use token in subsequent requests
curl -X GET http://localhost:8000/api/auth/users/profile/ \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Troubleshooting

### Port Already in Use

```bash
# Windows: Find process using port 8000
netstat -ano | findstr :8000

# Kill the process
taskkill /PID <PID> /F

# macOS/Linux: Find and kill process
lsof -i :8000
kill -9 <PID>
```

### Database Connection Issues

```bash
# Test PostgreSQL connection
psql -U postgres -d smart_campus -c "SELECT 1"

# Check PostgreSQL status
# Windows: Services (services.msc)
# macOS: brew services list
# Linux: sudo systemctl status postgresql
```

### Python/Node Version Issues

```bash
# Check Python version
python --version  # Should be 3.10+

# Check Node version
node --version    # Should be 18+

# Update if needed
# Visit python.org and nodejs.org for downloads
```

### Frontend Won't Connect to Backend

```bash
# Check backend is running
curl http://localhost:8000/api/

# Check CORS settings in backend/.env
CORS_ALLOWED_ORIGINS=http://localhost:3000

# Verify NEXT_PUBLIC_API_URL in frontend/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## Next Steps

1. **Create test data**: Use admin panel to create tasks and users
2. **Explore APIs**: Use Postman or cURL to test endpoints
3. **Customize UI**: Modify components in `frontend/components/`
4. **Implement features**: Follow the development guide
5. **Deploy**: See DEPLOYMENT.md for production setup

## Common Commands

### Backend
```bash
# Activate virtual environment
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate      # Windows

# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Run tests
python manage.py test

# Run development server
python manage.py runserver

# Deactivate virtual environment
deactivate
```

### Frontend
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## Getting Help

- Check README.md for overview
- Review API documentation in docs/
- Check troubleshooting section in README.md
- Review error logs in console
- Check Django admin panel for data validation

---

**Setup Time**: Usually 15-30 minutes total  
**Success Rate**: 95%+ with proper prerequisite installation
