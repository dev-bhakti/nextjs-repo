# Blog Platform Frontend

Angular 13 frontend application for the Blog Platform.

## Features

- User authentication (Login/Register)
- View all published blogs
- Create, edit, and delete your own blogs
- Search functionality
- Responsive design
- JWT token-based authentication

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Angular CLI 13

## Installation

1. Install dependencies:
```bash
npm install
```

2. Install Angular CLI (if not already installed):
```bash
npm install -g @angular/cli@13
```

3. Configure API endpoint:
Edit `src/environments/environment.ts` to point to your backend API.

4. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:4200`

## Build

To build the project for production:
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/        # Angular components
│   │   │   ├── blog-detail/
│   │   │   ├── blog-form/
│   │   │   ├── blog-list/
│   │   │   ├── login/
│   │   │   ├── my-blogs/
│   │   │   └── register/
│   │   ├── guards/            # Route guards
│   │   ├── interceptors/      # HTTP interceptors
│   │   ├── models/            # TypeScript interfaces
│   │   ├── services/          # Angular services
│   │   ├── app-routing.module.ts
│   │   ├── app.component.ts
│   │   └── app.module.ts
│   ├── environments/          # Environment configs
│   ├── assets/
│   ├── styles.css            # Global styles
│   └── index.html
├── angular.json
├── package.json
└── tsconfig.json
```

## Available Routes

- `/` - Home page (all published blogs)
- `/login` - Login page
- `/register` - Registration page
- `/blog/:id` - View single blog
- `/create-blog` - Create new blog (protected)
- `/edit-blog/:id` - Edit blog (protected)
- `/my-blogs` - User's blogs (protected)

## Environment Configuration

### Development
File: `src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};
```

### Production
File: `src/environments/environment.prod.ts`
```typescript
export const environment = {
  production: true,
  apiUrl: 'YOUR_PRODUCTION_API_URL'
};
```

