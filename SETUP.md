# Setup Guide - Smart Wardrobe Platform

This guide will walk you through setting up the Smart Wardrobe application from scratch.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Getting API Keys](#getting-api-keys)
3. [Local Setup](#local-setup)
4. [Docker Setup](#docker-setup)
5. [Database Setup](#database-setup)
6. [Troubleshooting](#troubleshooting)

## Prerequisites

### Required Software
- **Node.js**: Version 20.0.0 or higher
- **npm**: Version 9.0.0 or higher (comes with Node.js)
- **PostgreSQL**: Version 15 or higher
- **Docker** (optional): For containerized development
- **Docker Compose** (optional): For multi-container setup

### Verify Installation
```bash
node --version  # Should be >= 20.0.0
npm --version   # Should be >= 9.0.0
psql --version  # Should be >= 15.0
docker --version  # Optional
docker-compose --version  # Optional
```

## Getting API Keys

### 1. Cloudinary (Image Storage)

1. Visit [Cloudinary](https://cloudinary.com/)
2. Sign up for a free account
3. After logging in, go to Dashboard
4. Copy your credentials:
   - Cloud Name
   - API Key
   - API Secret

### 2. OpenWeatherMap (Weather Data)

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Go to API Keys section
4. Generate a new API key
5. Copy the API key (may take 10-15 minutes to activate)

## Local Setup

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd smart-wardrobe-v1
```

### Step 2: Set Up PostgreSQL Database

**Option A: Using PostgreSQL CLI**
```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE smart_wardrobe;

# Exit
\q
```

**Option B: Using pgAdmin**
1. Open pgAdmin
2. Right-click on Databases
3. Create > Database
4. Name: smart_wardrobe
5. Click Save

### Step 3: Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file with your credentials
nano .env  # or use any text editor
```

**Edit backend/.env:**
```env
NODE_ENV=development
PORT=5000

# Update with your PostgreSQL credentials
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/smart_wardrobe?schema=public

# Generate strong secrets (use: openssl rand -base64 32)
JWT_SECRET=your-generated-secret-here
JWT_EXPIRES_IN=7d
REFRESH_TOKEN_SECRET=your-generated-refresh-secret-here
REFRESH_TOKEN_EXPIRES_IN=30d

# Add your Cloudinary credentials
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Add your OpenWeatherMap API key
OPENWEATHERMAP_API_KEY=your-api-key

FRONTEND_URL=http://localhost:3000
```

**Initialize Database:**
```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# (Optional) Open Prisma Studio to view database
npm run prisma:studio
```

**Start Backend Server:**
```bash
npm run dev
```

Server should now be running on http://localhost:5000

### Step 4: Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file
nano .env  # or use any text editor
```

**Edit frontend/.env:**
```env
VITE_API_URL=http://localhost:5000/api
```

**Start Frontend Server:**
```bash
npm run dev
```

Application should now be running on http://localhost:3000

## Docker Setup

### Quick Start

```bash
# From project root
docker-compose up -d
```

This will:
- Start PostgreSQL database
- Build and start backend server
- Build and start frontend server

### Detailed Steps

**1. Update Environment Variables**

Edit `docker-compose.yml` to add your API keys:

```yaml
backend:
  environment:
    # ... other variables
    CLOUDINARY_CLOUD_NAME: your-cloud-name
    CLOUDINARY_API_KEY: your-api-key
    CLOUDINARY_API_SECRET: your-api-secret
    OPENWEATHERMAP_API_KEY: your-api-key
```

**2. Build and Start Containers**

```bash
# Build images
docker-compose build

# Start containers
docker-compose up -d

# View logs
docker-compose logs -f

# Stop containers
docker-compose down
```

**3. Access Services**

- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- PostgreSQL: localhost:5432

**4. Useful Docker Commands**

```bash
# View running containers
docker ps

# Access backend container
docker exec -it smart-wardrobe-backend sh

# Access database
docker exec -it smart-wardrobe-db psql -U postgres -d smart_wardrobe

# View backend logs
docker logs smart-wardrobe-backend -f

# Rebuild specific service
docker-compose up -d --build backend

# Remove all containers and volumes
docker-compose down -v
```

## Database Setup

### Migrations

```bash
# Create a new migration
cd backend
npm run prisma:migrate

# Reset database (caution: deletes all data)
npx prisma migrate reset

# View database in browser
npm run prisma:studio
```

### Seed Data (Optional)

Create a seed file `backend/prisma/seed.ts`:

```typescript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Add seed data here
  console.log('Seeding database...');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

Run seed:
```bash
npx prisma db seed
```

## Troubleshooting

### Common Issues

#### 1. Port Already in Use

**Error**: `EADDRINUSE: address already in use :::5000`

**Solution**:
```bash
# Find process using port
lsof -i :5000  # Mac/Linux
netstat -ano | findstr :5000  # Windows

# Kill the process
kill -9 <PID>  # Mac/Linux
taskkill /PID <PID> /F  # Windows
```

#### 2. Database Connection Failed

**Error**: `Can't reach database server`

**Solutions**:
- Verify PostgreSQL is running
- Check DATABASE_URL in .env
- Ensure database exists
- Check firewall settings

```bash
# Test PostgreSQL connection
psql -U postgres -d smart_wardrobe
```

#### 3. Prisma Migration Errors

**Error**: `Migration failed`

**Solution**:
```bash
# Reset database
npx prisma migrate reset

# Regenerate Prisma Client
npx prisma generate

# Run migrations again
npx prisma migrate dev
```

#### 4. Module Not Found

**Error**: `Cannot find module`

**Solution**:
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 5. CORS Errors

**Error**: `CORS policy: No 'Access-Control-Allow-Origin'`

**Solution**:
- Check FRONTEND_URL in backend/.env
- Ensure backend server is running
- Clear browser cache

#### 6. Image Upload Fails

**Error**: `Failed to upload image`

**Solutions**:
- Verify Cloudinary credentials
- Check file size (max 5MB)
- Ensure file type is allowed (jpg, png, gif, webp)

#### 7. Weather API Not Working

**Error**: `Failed to fetch weather data`

**Solutions**:
- Verify OpenWeatherMap API key
- Wait 10-15 minutes for new API keys to activate
- Check user location is set
- Verify API key hasn't exceeded rate limit

### Getting Help

If you encounter issues:

1. Check error logs:
   ```bash
   # Backend logs
   docker logs smart-wardrobe-backend

   # Frontend logs
   docker logs smart-wardrobe-frontend
   ```

2. Verify all services are running:
   ```bash
   docker ps
   ```

3. Check environment variables:
   ```bash
   # In backend container
   docker exec smart-wardrobe-backend env
   ```

4. Restart services:
   ```bash
   docker-compose restart
   ```

## Next Steps

After successful setup:

1. **Test the API**: Visit http://localhost:5000/api/health
2. **Create an Account**: Register at http://localhost:3000/register
3. **Add Clothing Items**: Upload your first wardrobe item
4. **Check Weather**: View recommendations based on your location
5. **Create Outfits**: Build your first outfit combination

## Development Tips

### Hot Reload
Both frontend and backend support hot reload in development mode. Changes will be automatically reflected.

### Database Exploration
Use Prisma Studio to view and edit database records:
```bash
cd backend
npm run prisma:studio
```

### API Testing
Use tools like Postman or curl to test API endpoints:
```bash
# Health check
curl http://localhost:5000/api/health

# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","firstName":"Test","lastName":"User"}'
```

## Production Deployment

For production deployment, refer to the main README.md file for detailed instructions on:
- Environment configuration
- Security hardening
- Performance optimization
- Monitoring setup
- Backup strategies

---

Need help? Open an issue on GitHub or contact support.
