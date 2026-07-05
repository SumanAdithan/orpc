import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { OpenAPIGenerator } from '@orpc/openapi';
import { ZodToJsonSchemaConverter } from '@orpc/zod';
import { contract } from '@repo/contract';
import swaggerUi from 'swagger-ui-express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bodyParser: false,
  });

  app.enableCors({
    origin: 'http://localhost:5173',
  });

  const generator = new OpenAPIGenerator({
    schemaConverters: [new ZodToJsonSchemaConverter()],
  });

  const spec = await generator.generate(contract, {
    info: {
      title: 'Planet API',
      version: '1.0.0',
    },
  });

  const expressApp = app.getHttpAdapter().getInstance();
  expressApp.use('/docs', swaggerUi.serve, swaggerUi.setup(spec));

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
