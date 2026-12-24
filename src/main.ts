import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const redisUrl = process.env.REDIS_URL;
  const redisPassword = process.env.REDIS_PASSWORD;

  if (!redisUrl || !redisPassword) {
    throw new Error('REDIS_URL and REDIS_PASSWORD must be configured in the environment.');
  }

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.REDIS,
    options: {
      url: redisUrl,
      password: redisPassword,
    },
  });

  await app.listen();
}

bootstrap().catch((error: unknown) => {
  console.error('Failed to start Redis microservice:', error);
  process.exit(1);
});
