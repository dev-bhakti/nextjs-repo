# Blog Platform - Full Stack Application

A complete blog platform built with **Node.js**, **Express**, **PostgreSQL**, and **Angular 13**.

## 🚀 Features

### Backend (Node.js + Express + PostgreSQL)
- ✅ RESTful API with full CRUD operations
- ✅ JWT-based authentication & authorization
- ✅ Secure password hashing with bcrypt
- ✅ PostgreSQL database with Sequelize ORM
- ✅ Configuration management with environment variables
- ✅ Authorization middleware for protected routes
- ✅ Controllers for clean business logic separation

### Frontend (Angular 13)
- ✅ Modern, responsive UI
- ✅ User authentication (Login/Register)
- ✅ Blog management (Create, Read, Update, Delete)
- ✅ Search functionality
- ✅ My Blogs dashboard
- ✅ HTTP interceptors for token management
- ✅ Route guards for protected pages

## 📁 Project Structure

```
blog-platform/
├── backend/
│   ├── config/              # Configuration files
│   │   ├── app.config.js
│   │   └── database.config.js
│   ├── controllers/         # Business logic
│   │   ├── auth.controller.js
│   │   └── blog.controller.js
│   ├── middleware/          # Custom middleware
│   │   └── auth.middleware.js
│   ├── models/              # Database models
│   │   ├── index.js
│   │   ├── user.model.js
│   │   └── blog.model.js
│   ├── routes/              # API routes
│   │   ├── index.js
│   │   ├── auth.routes.js
│   │   └── blog.routes.js
│   ├── .env.example         # Environment variables template
│   ├── .gitignore
│   ├── package.json
│   ├── server.js            # Entry point
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/  # Angular components
│   │   │   ├── guards/      # Route guards
│   │   │   ├── interceptors/# HTTP interceptors
│   │   │   ├── models/      # TypeScript interfaces
│   │   │   ├── services/    # Angular services
│   │   │   └── app.module.ts
│   │   ├── environments/    # Environment configs
│   │   └── styles.css
│   ├── angular.json
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
│
├── database/
│   ├── setup.sql            # Database schema
│   └── reset.sql            # Reset script
│
└── README.md                # This file
```

## 🛠️ Prerequisites

- **Node.js** (v14 or higher)
- **PostgreSQL** (v12 or higher)
- **npm** or **yarn**
- **Angular CLI** 13

## 📦 Installation

### 1. Database Setup

```bash
# Login to PostgreSQL
psql -U postgres

# Run the setup script
\i database/setup.sql
```

Or manually:
```sql
CREATE DATABASE blog_platform;
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your database credentials
# Update: DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD, JWT_SECRET

# Start the server
npm run dev
```

Backend will run on: `http://localhost:3000`

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Install Angular CLI globally (if not installed)
npm install -g @angular/cli@13

# Start the development server
npm start
```

Frontend will run on: `http://localhost:4200`

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description | Protected |
|--------|----------|-------------|-----------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/profile` | Get user profile | Yes |

### Blogs
| Method | Endpoint | Description | Protected |
|--------|----------|-------------|-----------|
| GET | `/api/blogs` | Get all blogs | No |
| GET | `/api/blogs/:id` | Get blog by ID | No |
| POST | `/api/blogs` | Create new blog | Yes |
| PUT | `/api/blogs/:id` | Update blog | Yes |
| DELETE | `/api/blogs/:id` | Delete blog | Yes |
| GET | `/api/blogs/user/my-blogs` | Get user's blogs | Yes |

## 🔐 Environment Variables

### Backend (.env)

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=blog_platform
DB_USER=postgres
DB_PASSWORD=your_password

# JWT Configuration
JWT_SECRET=your_secret_key_here_change_in_production
JWT_EXPIRES_IN=24h

# CORS Configuration
CORS_ORIGIN=http://localhost:4200
```

### Frontend (environment.ts)

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};
```

## 📊 Database Schema

### Users Table
- id (Primary Key)
- username (Unique)
- email (Unique)
- password (Hashed)
- firstName
- lastName
- isActive
- createdAt
- updatedAt

### Blogs Table
- id (Primary Key)
- title
- content
- summary
- slug (Unique)
- userId (Foreign Key → users.id)
- status (enum: draft, published, archived)
- publishedAt
- tags (Array)
- createdAt
- updatedAt

## 🎯 Features Breakdown

### Backend Features
1. **Config Management**: Centralized configuration in `config/` folder
2. **Authorization Middleware**: JWT token validation for protected routes
3. **Controllers**: Separated business logic in controllers
4. **Models**: Sequelize ORM models with relationships
5. **Routes**: Organized API endpoints
6. **Security**: Password hashing, JWT tokens, CORS enabled

### Frontend Features
1. **Authentication**: Login/Register with JWT storage
2. **Blog Management**: Full CRUD operations
3. **Search**: Search blogs by title/content
4. **My Blogs**: User's personal blog dashboard
5. **Guards**: Route protection for authenticated users
6. **Interceptors**: Automatic token attachment to requests
7. **Responsive Design**: Mobile-friendly UI

## 🚀 Running the Application

1. Start PostgreSQL database
2. Run backend: `cd backend && npm run dev`
3. Run frontend: `cd frontend && npm start`
4. Open browser: `http://localhost:4200`

## 📝 Usage Flow

1. **Register** a new account at `/register`
2. **Login** with your credentials at `/login`
3. **View** all published blogs on the home page
4. **Create** a new blog from "Create Blog" page
5. **Manage** your blogs from "My Blogs" page
6. **Edit/Delete** your own blogs
7. **Search** for blogs using the search bar

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm start  # Runs on port 4200 with live reload
```

## 📦 Building for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
# Build files will be in dist/
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Technologies Used

### Backend
- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- JWT (jsonwebtoken)
- bcryptjs
- dotenv
- CORS

### Frontend
- Angular 13
- TypeScript
- RxJS
- Angular Router
- Angular HTTP Client
- Angular Forms (Reactive)

## 🐛 Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check database credentials in `.env`
- Ensure database exists: `CREATE DATABASE blog_platform;`

### CORS Issues
- Verify `CORS_ORIGIN` in backend `.env` matches frontend URL
- Check frontend `apiUrl` in `environment.ts`

### Authentication Issues
- Clear browser localStorage
- Check JWT_SECRET is set in backend `.env`
- Verify token is being sent in Authorization header

## 📞 Support

For issues and questions, please create an issue in the repository.

---

**Happy Coding! 🎉**

