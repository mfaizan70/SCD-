import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  // Default port 3000
  let port = process.env.PORT ?? 3000;

  try {
    const app = await NestFactory.create(AppModule);
    await app.listen(port);
    console.log(`Nest application is running on http://localhost:${port}`);
  } catch (err: any) {
    if (err.code === 'EADDRINUSE') {
      console.warn(`Port ${port} is already in use! Trying port ${Number(port) + 1}...`);
      port = Number(port) + 1;

      const app = await NestFactory.create(AppModule);
      await app.listen(port);
      console.log(`Nest application is now running on http://localhost:${port}`);
    } else {
      console.error(err);
      process.exit(1);
    }
  }
}

bootstrap();