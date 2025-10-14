# @repo/schemas

Shared Zod schemas package for the POS application.

## Purpose

This package contains all the data validation schemas used across the POS application. It uses [Zod](https://zod.dev/) for runtime validation and TypeScript type generation.

## Schemas Included

- **UserSchema**: User entity validation (admin, cashier, manager roles)
- **ProductSchema**: Product entity validation for inventory
- **ApiResponseSchema**: Standard API response format
- **HealthCheckResponseSchema**: Health check endpoint response

## Usage

```typescript
import { UserSchema, ProductSchema, ApiResponseSchema } from '@repo/schemas';

// Validate user data
const userData = {
  id: '123e4567-e89b-12d3-a456-426614174000',
  name: 'John Doe',
  email: 'john@example.com',
  role: 'cashier',
  createdAt: new Date(),
  updatedAt: new Date(),
};

const validatedUser = UserSchema.parse(userData);
```

## Development

```bash
# Build the package
pnpm build

# Watch for changes during development
pnpm dev

# Type check
pnpm check-types
```

## Adding New Schemas

1. Add your schema definition to `src/index.ts`
2. Export both the schema and its inferred type
3. Run `pnpm build` to compile
4. Import and use in other packages/apps
