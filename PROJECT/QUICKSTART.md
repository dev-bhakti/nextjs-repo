# Quick Start Guide

Follow these steps to run the Blog Platform:

## 1. Database Setup (PostgreSQL)

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE blog_platform;

# Exit psql
\q
```

Or run the SQL setup script:
```bash
psql -U postgres -f database/setup.sql
```

## 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file with your database credentials
# At minimum, update: DB_PASSWORD and JWT_SECRET

# Start backend server
npm run dev
```

✅ Backend should be running on http://localhost:3000

## 3. Frontend Setup

```bash
# Open a new terminal
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Install Angular CLI (if needed)
npm install -g @angular/cli@13

# Start frontend server
npm start
```

✅ Frontend should be running on http://localhost:4200

## 4. Test the Application

1. Open browser: http://localhost:4200
2. Click "Register" and create an account
3. Login with your credentials
4. Create your first blog post!

## Common Issues

### Database Connection Error
- Make sure PostgreSQL is running
- Check your .env file has correct database credentials
- Verify database 'blog_platform' exists

### Backend Port Already in Use
- Change PORT in backend/.env file
- Or kill the process using port 3000

### Frontend Port Already in Use
- Change port: `ng serve --port 4300`
- Or kill the process using port 4200

### CORS Error
- Ensure CORS_ORIGIN in backend/.env matches your frontend URL
- Default: http://localhost:4200

## Default Credentials

No default users are created. You need to register a new account.

## Need Help?

Check the main README.md for detailed documentation.

