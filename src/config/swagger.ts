import swaggerJsdoc from 'swagger-jsdoc';

export const specs = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Matchmaking API',
      version: '1.0.0',
      description: 'API Node/Express/TS avec Supabase, JWT, validations Zod, Swagger, Winston et matching pondéré.',
    },
    servers: [{ url: '/' }],
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
    },
  },
  apis: ['./src/routes/*.ts'],
});
