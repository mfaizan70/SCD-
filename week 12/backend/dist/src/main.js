"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    app.enableCros();
    await app.listen(3001);
}
bootstrap();
//# sourceMappingURL=main.js.map