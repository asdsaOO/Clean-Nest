// main.ts

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as cookieParser from 'cookie-parser';
import { ValidationPipe } from '@nestjs/common'; // ✨ Importamos ValidationPipe

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const cookieParserFn = (cookieParser as any).default || cookieParser;
  app.use(cookieParserFn());

  app.enableCors({
    origin: ['http://localhost:4200'],
    credentials: true,
  });

  // ✨ CONFIGURACIÓN GLOBAL DEL VALIDATION PIPE
  app.useGlobalPipes(
    new ValidationPipe({
      // Habilita la transformación automática de tipos (ej. '3' -> 3)
      transform: true,
      // Elimina cualquier propiedad del payload que no esté definida en el DTO
      whitelist: true,
      // Opcional: Si quieres que lance error en lugar de ignorar propiedades no definidas
      //forbidNonWhitelisted: true,
    }),
  );
  // ------------------------------------------

  // 2. CONFIGURACIÓN DE SWAGGER
  const config = new DocumentBuilder()
    .setTitle('Sistema - API')
    .setDescription(
      'Documentación de la API para gestión de usuarios, roles y permisos.',
    )
    .setVersion('1.0')
    .addBearerAuth({
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      in: 'header',
    })
    .build();

  app.setGlobalPrefix('api');
  const document = SwaggerModule.createDocument(app, config);
  // Se establece la documentación en la ruta /api
  SwaggerModule.setup('api', app, document);
  // ---------------------------------

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
