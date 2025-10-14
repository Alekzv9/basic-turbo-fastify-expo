import 'dotenv/config';
import Fastify, { FastifyRequest, FastifyReply } from 'fastify';
import { HealthCheckResponseSchema, ApiResponseSchema } from '@repo/schemas';

const fastify = Fastify({
  logger: true,
});

// Health check endpoint
fastify.get(
  '/health',
  async (_request: FastifyRequest, _reply: FastifyReply) => {
    const response = {
      status: 'ok' as const,
      message: 'Backend server is running!',
      app: {
        name: process.env.APP_NAME || 'Backend API',
        version: process.env.APP_VERSION || '1.0.0',
        environment: process.env.NODE_ENV || 'development',
      },
    };

    // Validate response using schema
    const validatedResponse = HealthCheckResponseSchema.parse(response);
    return validatedResponse;
  }
);

// Simple greeting endpoint with schema validation
fastify.get(
  '/api/hello',
  async (_request: FastifyRequest, _reply: FastifyReply) => {
    const apiResponse = {
      success: true,
      message: 'Hello from Fastify backend!',
      data: {
        greeting: 'Hello from Fastify backend!',
        server: 'POS Backend API',
      },
      timestamp: new Date().toISOString(),
    };

    // Validate response using schema
    const validatedResponse = ApiResponseSchema.parse(apiResponse);
    return validatedResponse;
  }
);

// Simple endpoint with parameter
fastify.get<{
  Params: { name: string };
}>(
  '/api/hello/:name',
  async (
    request: FastifyRequest<{ Params: { name: string } }>,
    _reply: FastifyReply
  ) => {
    const { name } = request.params;
    return {
      message: `Hello, ${name}!`,
      timestamp: new Date().toISOString(),
    };
  }
);

// Start server
const start = async () => {
  try {
    const port = process.env.PORT ? parseInt(process.env.PORT) : 3001;
    const host = process.env.HOST ?? '0.0.0.0';

    await fastify.listen({ port, host });
    console.log(`🚀 Server listening on http://${host}:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
