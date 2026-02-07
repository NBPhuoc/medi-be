import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import {
  SWAGGER_API_CURRENT_VERSION,
  SWAGGER_API_DESCRIPTION,
  SWAGGER_API_NAME,
  SWAGGER_API_ROOT,
} from './constants';

/**
 * @export
 * @param {INestApplication} app
 * @returns {void}
 * @description Setup swagger for the application
 * @see {@link https://docs.nestjs.com/controllers#swagger-documentation}
 */

export function setupSwagger(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle(SWAGGER_API_NAME)
    .setDescription(SWAGGER_API_DESCRIPTION)
    .setVersion(SWAGGER_API_CURRENT_VERSION)
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Enter JWT token',
      },
      'Authorization',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // SwaggerModule.setup(SWAGGER_API_ROOT, app, document, {
  //   // customfavIcon: 'https://gopstorage0.blob.core.windows.net/appicon/logo.png',
  //   customJs: [
  //     'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.10.5/swagger-ui-bundle.min.js',
  //     'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.10.5/swagger-ui-standalone-preset.min.js',
  //   ],
  //   customCssUrl: [
  //     'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.10.5/swagger-ui.min.css',
  //     'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.10.5/swagger-ui.css',
  //   ],
  //   customSiteTitle: SWAGGER_API_SITE_TITLE,
  //   swaggerOptions: {
  //     docExpansion: 'none',
  //     filter: true,
  //     showRequestDuration: true,
  //   },
  //   jsonDocumentUrl: '/docs-json',
  // });

  app.use(
    SWAGGER_API_ROOT,
    apiReference({
      title: SWAGGER_API_NAME,
      theme: 'bluePlanet',
      persistAuth: true,
      content: document,
      showDeveloperTools: 'never',
      documentDownloadType: 'json',
    }),
  );
}
