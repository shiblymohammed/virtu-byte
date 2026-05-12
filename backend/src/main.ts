import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalFilters(new GlobalExceptionFilter());

  app.enableCors({
    origin: [process.env.FRONTEND_URL || "http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  });

  await app.listen(3000);
}
bootstrap();
