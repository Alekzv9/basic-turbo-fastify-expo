# Production Deployment Guide

## VPS Deployment Instructions

This backend is designed to run on a VPS or any Node.js server environment.

### Prerequisites

- Node.js 18+ (recommended: Node.js 22)
- pnpm (recommended) or npm

### Deployment Steps

#### Option 1: Direct TypeScript Build (Recommended for VPS)

1. **Install dependencies:**

```bash
pnpm install --prod
```

2. **Build the application:**

```bash
pnpm turbo build
# or for backend only:
pnpm --filter @repo/backend build
```

3. **Start the server:**

```bash
cd apps/backend
npm start
```

#### Option 2: Using Docker (Recommended for containerized deployment)

1. Create a `Dockerfile` in the root:

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY . .
RUN npm install -g pnpm
RUN pnpm install --frozen-lockfile
RUN pnpm turbo build
WORKDIR /app/apps/backend
EXPOSE 3001
CMD ["npm", "start"]
```

### Production Environment Variables

Create a `.env` file in `apps/backend/`:

```env
NODE_ENV=production
APP_NAME=POS Backend API
APP_VERSION=1.0.0
PORT=3001
```

### File Structure for VPS

After building, you need these files on your VPS:

```
/your-app/
├── package.json (root)
├── pnpm-workspace.yaml
├── packages/
│   └── schemas/
│       ├── package.json
│       └── dist/
└── apps/
    └── backend/
        ├── package.json
        ├── dist/
        └── .env
```

### Health Check

Once deployed, verify the server is running:

```bash
curl http://your-server:3001/health
```

Expected response:

```json
{
  "status": "ok",
  "message": "Backend server is running!",
  "app": {
    "name": "POS Backend API",
    "version": "1.0.0",
    "environment": "production"
  }
}
```

### Process Management

For production, use a process manager like PM2:

```bash
npm install -g pm2
cd apps/backend
pm2 start dist/index.js --name "pos-backend"
pm2 save
pm2 startup
```
