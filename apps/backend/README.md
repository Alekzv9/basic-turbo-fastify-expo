# Backend API

A Fastify-based REST API server built with TypeScript.

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm

### Installation

```bash
# Install dependencies (from root)
pnpm install
```

### Development

```bash
# Start development server
pnpm dev

# Or using Turbo from root
pnpm turbo dev --filter=@repo/backend
```

### Build

```bash
# Build the project
pnpm build

# Or using Turbo from root
pnpm turbo build --filter=@repo/backend
```

### Production

```bash
# Start production server
pnpm start
```

## API Endpoints

The server runs on `http://localhost:3001` by default.

### Health Check

- **GET** `/health`
- Returns server status information

**Response:**

```json
{
  "status": "ok",
  "message": "Backend server is running!"
}
```

### Hello World

- **GET** `/api/hello`
- Returns a simple greeting message

**Response:**

```json
{
  "message": "Hello from Fastify backend!",
  "timestamp": "2023-10-14T10:30:00.000Z"
}
```

### Personalized Greeting

- **GET** `/api/hello/:name`
- Returns a personalized greeting

**Parameters:**

- `name` (string) - The name to greet

**Response:**

```json
{
  "message": "Hello, John!",
  "timestamp": "2023-10-14T10:30:00.000Z"
}
```

## Environment Variables

Copy `.env.example` to `.env` and adjust as needed:

- `PORT` - Server port (default: 3001)
- `HOST` - Server host (default: 0.0.0.0)
- `NODE_ENV` - Environment (development/production)

## Project Structure

```
src/
├── index.ts          # Main server file with Fastify setup
├── ...               # Additional modules as needed
```
