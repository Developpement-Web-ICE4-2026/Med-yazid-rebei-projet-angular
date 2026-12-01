import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  const apiPrefix = process.env.API_PREFIX || 'api';
  app.setGlobalPrefix(apiPrefix);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('EcoTrack API – Gestion de Flotte & Empreinte Carbone')
    .setDescription(
      'Documentation OpenAPI 3.0 de l’API REST EcoTrack : gestion CRUD de la flotte, suivi des trajets avec calcul automatique de CO₂ (ADEME), statistiques RSE et authentification JWT.',
    )
    .setVersion('1.0.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Saisir le token JWT obtenu via POST /api/auth/login',
      },
      'JWT-auth',
    )
    .addTag('Health', 'Vérification de l’état du serveur API')
    .addTag('Auth', 'Authentification JWT et profils (Manager / Driver)')
    .addTag('Vehicles', 'CRUD complet de la flotte de véhicules')
    .addTag('Trips', 'CRUD complet des trajets et calcul d’empreinte carbone')
    .addTag('Stats', 'Indicateurs RSE et bilan carbone global')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('swagger', app, document, {
    customSiteTitle: 'EcoTrack API - Swagger UI',
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'list',
    },
  });

  const port = Number(process.env.PORT) || 5000;
  await app.listen(port, '0.0.0.0');
  console.log(`EcoTrack API running on: http://localhost:${port}/${apiPrefix}`);
  console.log(`Swagger UI available on: http://localhost:${port}/swagger`);
}
bootstrap();
