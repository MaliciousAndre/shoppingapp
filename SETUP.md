# Shopping Assistant - Setup Guide

This guide will help you set up and run the In-Store Shopping Assistant system.

## System Requirements

- Node.js 18+ and npm
- PostgreSQL 14+
- Docker and Docker Compose (for containerized deployment)

## Quick Start with Docker

The easiest way to run the entire system:

```bash
# Start all services
docker-compose up --build

# Access the applications:
# - Shopper PWA: http://localhost:3000
# - Kiosk App: http://localhost:3002
# - Admin Portal: http://localhost:3003
# - Backend API: http://localhost:3001
```

The database will be automatically migrated and seeded with sample data.

## Manual Setup (Development)

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install all workspace dependencies
npm run install:all
```

### 2. Configure Environment

```bash
# Copy backend environment file
cd backend
cp .env.example .env

# Edit .env with your PostgreSQL credentials
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=shopping_assistant
# DB_USER=postgres
# DB_PASSWORD=your_password
```

### 3. Setup Database

```bash
# Create PostgreSQL database
createdb shopping_assistant

# Run migrations
npm run migrate --workspace=backend

# Seed sample data
npm run seed --workspace=backend
```

### 4. Run Development Servers

```bash
# Run all services in development mode
npm run dev

# Or run individually:
npm run dev:backend   # API server on :3001
npm run dev:shopper   # Shopper PWA on :3000
npm run dev:kiosk     # Kiosk app on :3002
npm run dev:admin     # Admin portal on :3003
```

## Demo Credentials

After seeding the database, use these credentials:

**Shopper Account:**
- Email: `shopper@example.com`
- Password: `shopper123`

**Admin Account:**
- Email: `admin@example.com`
- Password: `admin123`

## Application URLs

- **Shopper PWA**: http://localhost:3000
  - Mobile-first shopping list management
  - QR code scanning
  - Turn-by-turn routing

- **Kiosk App**: http://localhost:3002
  - In-store touchscreen interface
  - List input and QR generation

- **Admin Portal**: http://localhost:3003
  - Store and aisle management
  - Item catalog and planogram
  - Analytics dashboard

- **Backend API**: http://localhost:3001
  - REST API endpoints
  - Health check: http://localhost:3001/health

## Testing the System

1. **Create a shopping list** (Shopper PWA):
   - Login with shopper credentials
   - Create a new list
   - Add items (e.g., "Milk", "Bread", "Bananas")
   - Generate route

2. **Use the kiosk** (Kiosk App):
   - Enter items on the welcome screen
   - Generate QR code
   - Scan with Shopper PWA app

3. **View analytics** (Admin Portal):
   - Login with admin credentials
   - View dashboard metrics
   - Manage stores and items

## iOS Conversion (Future)

The Shopper PWA is built with React and can be converted to React Native:

1. Create new React Native project
2. Copy shared business logic from `shopper-app/src`
3. Replace web components with React Native equivalents
4. Use `react-native-qrcode-scanner` for QR scanning
5. Implement native navigation

Key files to migrate:
- `src/store/authStore.js` (state management)
- `src/api/client.js` (API client)
- Business logic from pages

## Production Deployment

### Docker Deployment

```bash
# Build and deploy with Docker Compose
docker-compose -f docker-compose.prod.yml up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Manual Deployment

1. **Backend** (Node.js):
   ```bash
   cd backend
   npm install --production
   npm run migrate
   npm start
   ```
   Deploy to: Fly.io, Railway, Render, AWS ECS

2. **Frontend Apps** (Static Sites):
   ```bash
   npm run build --workspace=shopper-app
   npm run build --workspace=kiosk-app
   npm run build --workspace=admin-portal
   ```
   Deploy to: Vercel, Netlify, AWS S3 + CloudFront

3. **Database**:
   Use managed PostgreSQL: AWS RDS, Heroku Postgres, Supabase

## Environment Variables for Production

```bash
# Backend
PORT=3001
NODE_ENV=production
DB_HOST=your-db-host
DB_PORT=5432
DB_NAME=shopping_assistant
DB_USER=your-db-user
DB_PASSWORD=your-secure-password
JWT_SECRET=your-secure-random-secret
JWT_EXPIRES_IN=7d
CORS_ORIGIN=https://yourdomain.com

# Frontend Apps
VITE_API_URL=https://api.yourdomain.com/api
```

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running: `pg_isready`
- Check credentials in `.env`
- Ensure database exists: `psql -l`

### Port Already in Use
- Backend: Change `PORT` in `.env`
- Frontend: Change port in `vite.config.js`

### Build Failures
- Clear caches: `npm run clean` (if available)
- Delete `node_modules` and reinstall
- Ensure Node.js version is 18+

## Architecture Overview

```
shopping-assistant/
├── backend/           # Node.js/Express API
│   ├── src/
│   │   ├── routes/   # API endpoints
│   │   ├── db/       # Database & migrations
│   │   └── services/ # Business logic
│   └── package.json
├── shopper-app/      # React PWA
│   ├── src/
│   │   ├── pages/    # Route components
│   │   ├── components/
│   │   └── store/    # State management
│   └── package.json
├── kiosk-app/        # React kiosk
│   ├── src/
│   │   └── components/
│   └── package.json
├── admin-portal/     # React admin
│   ├── src/
│   │   └── pages/
│   └── package.json
└── docker-compose.yml
```

## Next Steps

1. **Customize store layout** in Admin Portal
2. **Add real items** to your catalog
3. **Test route generation** with actual data
4. **Monitor analytics** to optimize placement
5. **Deploy to production** when ready

For issues or questions, see the main README.md
