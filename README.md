# In-Store Shopping Assistant

An intelligent wayfinding system for grocery stores with kiosk integration and mobile routing.

## System Overview

This system consists of four main components:

1. **Backend API** - Node.js/Express server with PostgreSQL
2. **Shopper PWA** - React Progressive Web App for shoppers (iOS-ready via React Native conversion)
3. **Kiosk App** - React touchscreen application for in-store kiosks
4. **Admin Portal** - React web application for store management

## Architecture

### Frontends
- **Kiosk**: React (web, touchscreen), locked fullscreen
- **Shopper app**: React PWA (convertible to React Native for iOS)
- **Admin**: React (web) with protected routes

### Backend
- Node.js (Express)
- PostgreSQL database
- JWT authentication
- RESTful API

### Features

#### MVP Features
- List management (CRUD, import from CSV/text)
- Store map & routing (TSP algorithm with 2-opt)
- QR code flow (kiosk to mobile)
- Inventory awareness with substitutions
- Analytics event logging
- Admin planogram editor

#### Future Enhancements
- Real-time indoor positioning (BLE/UWB)
- Loyalty integration
- Dynamic rerouting
- Multi-store support

## Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

```bash
# Install all dependencies
npm run install:all

# Set up environment variables
cp backend/.env.example backend/.env
# Edit backend/.env with your database credentials

# Run database migrations
npm run migrate --workspace=backend

# Seed example data
npm run seed --workspace=backend
```

### Development

```bash
# Run all services in development mode
npm run dev

# Or run individually
npm run dev:backend   # API server on port 3001
npm run dev:shopper   # Shopper PWA on port 3000
npm run dev:kiosk     # Kiosk app on port 3002
npm run dev:admin     # Admin portal on port 3003
```

### Production Build

```bash
npm run build
```

## Deployment

See individual app directories for deployment instructions:
- [Backend Deployment](./backend/README.md)
- [Shopper PWA Deployment](./shopper-app/README.md)
- [Kiosk Deployment](./kiosk-app/README.md)
- [Admin Portal Deployment](./admin-portal/README.md)

## Converting to iOS

The Shopper PWA is built with React and can be converted to React Native:

1. Create new React Native project
2. Copy shared components and logic
3. Replace web-specific APIs (QR scanning, routing)
4. Use React Native libraries for native features

## License

MIT
