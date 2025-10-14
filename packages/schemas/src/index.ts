import { z } from 'zod';

// User schema - simple test schema for the POS application
export const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  role: z.enum(['admin', 'cashier', 'manager']),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type User = z.infer<typeof UserSchema>;

// Product schema - another test schema for POS
export const ProductSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1, 'Product name is required'),
  description: z.string().optional(),
  price: z.number().positive('Price must be positive'),
  category: z.string().min(1, 'Category is required'),
  stock: z.number().int().nonnegative('Stock must be non-negative'),
  barcode: z.string().optional(),
  isActive: z.boolean().default(true),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Product = z.infer<typeof ProductSchema>;

// API Response schema - utility schema for consistent API responses
export const ApiResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  data: z.any().optional(),
  error: z.string().optional(),
  timestamp: z.string().datetime(),
});

export type ApiResponse<T = any> = Omit<
  z.infer<typeof ApiResponseSchema>,
  'data'
> & {
  data?: T;
};

// Health check response schema
export const HealthCheckResponseSchema = z.object({
  status: z.literal('ok'),
  message: z.string(),
  app: z.object({
    name: z.string(),
    version: z.string(),
    environment: z.string(),
  }),
});

export type HealthCheckResponse = z.infer<typeof HealthCheckResponseSchema>;
