import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule} from './app.module';
import { swaggerImplementation } from './common/swagger/swagger-integration';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Swagger configuration.
  swaggerImplementation(app);

  // This is to use the environment variables from the main.app
  const configService = app.get(ConfigService);

  const port = configService.get('port');

  await app.listen(port);

  console.log(`\nApi is running in http://localhost:${port}`);
  console.log(`\nApi swagger in http://localhost:${port}/docs`);
}

void bootstrap();
