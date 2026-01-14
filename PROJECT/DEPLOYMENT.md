# Deployment Guide

This guide covers deploying the Blog Platform to production.

## 📋 Pre-Deployment Checklist

- [ ] PostgreSQL database setup
- [ ] Environment variables configured
- [ ] Build frontend for production
- [ ] Test all API endpoints
- [ ] Security review completed

## 🚀 Deployment Options

### Option 1: Traditional Server (VPS/Dedicated)

#### Backend Deployment

1. **Setup Server Environment**
```bash
# Update system
sudo apt update && sudo apt upgrade

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# Install PM2 for process management
sudo npm install -g pm2
```

2. **Deploy Backend**
```bash
# Clone or upload your code
cd /var/www/blog-platform

# Install dependencies
cd backend
npm install --production

# Setup environment
cp .env.example .env
nano .env  # Edit with production values

# Start with PM2
pm2 start server.js --name blog-api
pm2 save
pm2 startup
```

3. **Setup Nginx as Reverse Proxy**
```nginx
# /etc/nginx/sites-available/blog-api
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### Frontend Deployment

1. **Build for Production**
```bash
cd frontend
npm install
npm run build
```

2. **Deploy with Nginx**
```nginx
# /etc/nginx/sites-available/blog-frontend
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/blog-platform/frontend/dist/blog-platform-frontend;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

3. **Enable Sites**
```bash
sudo ln -s /etc/nginx/sites-available/blog-api /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/blog-frontend /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Option 2: Docker Deployment

1. **Create Dockerfile for Backend**
```dockerfile
# backend/Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

2. **Create Dockerfile for Frontend**
```dockerfile
# frontend/Dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist/blog-platform-frontend /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

3. **Create docker-compose.yml**
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:14-alpine
    environment:
      POSTGRES_DB: blog_platform
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./database/setup.sql:/docker-entrypoint-initdb.d/setup.sql
    ports:
      - "5432:5432"

  backend:
    build: ./backend
    environment:
      NODE_ENV: production
      DB_HOST: postgres
      DB_PORT: 5432
      DB_NAME: blog_platform
      DB_USER: postgres
      DB_PASSWORD: ${DB_PASSWORD}
      JWT_SECRET: ${JWT_SECRET}
      CORS_ORIGIN: ${CORS_ORIGIN}
    ports:
      - "3000:3000"
    depends_on:
      - postgres

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  postgres_data:
```

4. **Deploy with Docker**
```bash
# Create .env file with secrets
docker-compose up -d
```

### Option 3: Cloud Platforms

#### Heroku

**Backend:**
```bash
# Install Heroku CLI
heroku login
heroku create blog-platform-api

# Add PostgreSQL
heroku addons:create heroku-postgresql:hobby-dev

# Set environment variables
heroku config:set JWT_SECRET=your_secret
heroku config:set NODE_ENV=production
heroku config:set CORS_ORIGIN=https://your-frontend-url.com

# Deploy
git subtree push --prefix backend heroku main
```

**Frontend:**
```bash
# Use Vercel, Netlify, or similar
npm install -g vercel
cd frontend
vercel --prod
```

#### AWS (EC2 + RDS)

1. **RDS PostgreSQL Setup**
   - Create RDS PostgreSQL instance
   - Configure security groups
   - Run setup.sql on database

2. **EC2 Backend Setup**
   - Launch EC2 instance
   - Follow "Traditional Server" steps above
   - Update DB_HOST to RDS endpoint

3. **S3 + CloudFront for Frontend**
   - Build frontend: `npm run build`
   - Upload dist/ to S3 bucket
   - Configure CloudFront distribution
   - Update bucket policy for public read

## 🔐 Security Considerations

### 1. Environment Variables
- Never commit `.env` files
- Use strong JWT_SECRET (32+ characters)
- Use environment-specific secrets

### 2. Database Security
```sql
-- Create dedicated database user
CREATE USER blog_app WITH PASSWORD 'strong_password';
GRANT CONNECT ON DATABASE blog_platform TO blog_app;
GRANT USAGE ON SCHEMA public TO blog_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO blog_app;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO blog_app;
```

### 3. SSL/TLS Setup
```bash
# Using Let's Encrypt with Certbot
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d api.yourdomain.com
```

### 4. Backend Security Headers
```javascript
// Add to server.js
const helmet = require('helmet');
app.use(helmet());

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  next();
});
```

### 5. Rate Limiting
```javascript
// Add to server.js
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

## 📊 Monitoring & Logs

### PM2 Monitoring
```bash
# View logs
pm2 logs blog-api

# Monitor processes
pm2 monit

# View status
pm2 status
```

### Database Backups
```bash
# Create backup script
#!/bin/bash
BACKUP_DIR="/backups/postgres"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
pg_dump -U postgres blog_platform > "$BACKUP_DIR/blog_platform_$TIMESTAMP.sql"

# Setup cron job
crontab -e
# Add: 0 2 * * * /path/to/backup-script.sh
```

## 🔄 CI/CD Setup (GitHub Actions)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Blog Platform

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to server
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.SERVER_HOST }}
          username: ${{ secrets.SERVER_USER }}
          key: ${{ secrets.SSH_KEY }}
          script: |
            cd /var/www/blog-platform/backend
            git pull
            npm install
            pm2 restart blog-api

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build frontend
        run: |
          cd frontend
          npm install
          npm run build
      - name: Deploy to S3
        uses: jakejarvis/s3-sync-action@master
        with:
          args: --delete
        env:
          AWS_S3_BUCKET: ${{ secrets.S3_BUCKET }}
          AWS_ACCESS_KEY_ID: ${{ secrets.AWS_KEY }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET }}
          SOURCE_DIR: 'frontend/dist/blog-platform-frontend'
```

## 📈 Performance Optimization

### Backend
- Enable gzip compression
- Implement Redis caching
- Database indexing (already in setup.sql)
- Connection pooling (already configured)

### Frontend
- Enable production build
- Lazy loading modules
- Image optimization
- CDN for static assets

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Check connections
sudo -u postgres psql -c "SELECT * FROM pg_stat_activity;"
```

### PM2 Issues
```bash
# Restart all processes
pm2 restart all

# Clear logs
pm2 flush

# Delete and restart
pm2 delete blog-api
pm2 start server.js --name blog-api
```

## ✅ Post-Deployment Checklist

- [ ] All environment variables set correctly
- [ ] Database migrations run successfully
- [ ] SSL certificates configured
- [ ] Firewall rules configured
- [ ] Monitoring setup
- [ ] Backup system configured
- [ ] Test all API endpoints
- [ ] Test frontend functionality
- [ ] Performance testing completed
- [ ] Security audit completed

## 📞 Support

For deployment issues, refer to:
- Backend logs: `pm2 logs blog-api`
- Nginx logs: `/var/log/nginx/error.log`
- PostgreSQL logs: `/var/log/postgresql/`

