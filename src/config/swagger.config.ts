import type { INestApplication } from '@nestjs/common';
import {
  DocumentBuilder,
  type OpenAPIObject,
  SwaggerModule,
} from '@nestjs/swagger';

export const SWAGGER_PATH = 'docs';

/**
 * Builds the OpenAPI specification for the application, including the
 * self-hosted OpenAPI JSON and YAML routes registered outside Nest's router.
 */
export function createSwaggerDocument(app: INestApplication): OpenAPIObject {
  const config = new DocumentBuilder()
    .setTitle('Trip API')
    .setDescription('REST API documentation for the Trip backend service.')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter your JWT access token',
      },
      'bearer',
    )
    .addTag('app', 'Service status endpoints')
    .addTag('auth', 'User authentication and session management')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // SwaggerModule.setup() serves the spec outside Nest's router, so list its routes explicitly.
  document.paths[`/${SWAGGER_PATH}-json`] = {
    get: {
      tags: ['app'],
      summary: 'Get OpenAPI specification (JSON)',
      responses: {
        '200': { description: 'OpenAPI 3.0 JSON document' },
      },
    },
  };
  document.paths[`/${SWAGGER_PATH}-yaml`] = {
    get: {
      tags: ['app'],
      summary: 'Get OpenAPI specification (YAML)',
      responses: {
        '200': { description: 'OpenAPI 3.0 YAML document' },
      },
    },
  };

  return document;
}

/**
 * Mounts Swagger UI at /docs, OpenAPI JSON at /docs-json, and OpenAPI YAML at /docs-yaml.
 */
export function setupSwagger(app: INestApplication): void {
  SwaggerModule.setup(SWAGGER_PATH, app, () => createSwaggerDocument(app), {
    customSiteTitle: 'Trip API Docs',
    swaggerOptions: {
      persistAuthorization: true,
    },
  });
}
