# Blog Platform Backend

A RESTful API for a blog platform built with Node.js, Express, and PostgreSQL.

## Features

- User authentication (Register/Login) with JWT
- CRUD operations for blog posts
- Authorization middleware
- PostgreSQL database with Sequelize ORM
- Environment-based configuration

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create PostgreSQL database:
```sql
CREATE DATABASE blog_platform;
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` file with your database credentials and JWT secret.

4. Start the server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (Protected)

### Blogs
- `GET /api/blogs` - Get all blogs (with pagination)
- `GET /api/blogs/:id` - Get blog by ID
- `POST /api/blogs` - Create new blog (Protected)
- `PUT /api/blogs/:id` - Update blog (Protected)
- `DELETE /api/blogs/:id` - Delete blog (Protected)
- `GET /api/blogs/user/my-blogs` - Get user's blogs (Protected)

## Configuration Files

- `config/database.config.js` - Database configuration
- `config/app.config.js` - Application configuration
- `.env` - Environment variables

## Database Models

- **User**: username, email, password, firstName, lastName, isActive
- **Blog**: title, content, summary, slug, userId, status, publishedAt, tags

## Project Structure

```
backend/
├── config/              # Configuration files
├── controllers/         # Business logic
├── middleware/          # Custom middleware
├── models/              # Database models
├── routes/              # API routes
├── .env                 # Environment variables
├── .gitignore          # Git ignore file
├── package.json        # Dependencies
└── server.js           # Entry point
```

## Environment Variables

```
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=blog_platform
DB_USER=postgres
DB_PASSWORD=1234567890
JWT_SECRET=qwertyuiop
JWT_EXPIRES_IN=24h
CORS_ORIGIN=http://localhost:4200
```

