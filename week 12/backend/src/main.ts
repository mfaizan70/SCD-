async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCros(); // YE LINE LIKHNA ZAROORI HAI
  await app.listen(3001);
}
bootstrap();