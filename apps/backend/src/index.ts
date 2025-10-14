import 'dotenv/config';
import Fastify, { FastifyRequest, FastifyReply } from 'fastify';

const fastify = Fastify({
  logger: true,
});

// Health check endpoint
fastify.get(
  '/health',
  async (_request: FastifyRequest, _reply: FastifyReply) => {
    return {
      status: 'ok',
      message: 'Backend server is running!',
      app: {
        name: process.env.APP_NAME || 'Backend API',
        version: process.env.APP_VERSION || '1.0.0',
        environment: process.env.NODE_ENV || 'development',
      },
    };
  }
);

// Simple greeting endpoint
fastify.get(
  '/api/hello',
  async (_request: FastifyRequest, _reply: FastifyReply) => {
    return {
      message: 'Hello from Fastify backend!',
      timestamp: new Date().toISOString(),
    };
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
