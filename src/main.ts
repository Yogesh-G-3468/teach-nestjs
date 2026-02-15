import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

// TEACHING NOTES:
// 1. Point out the bootstrap() function as the entry point.
// 2. Explain NestFactory.create() creates the application instance.
// 3. Show how global pipes/filters apply to every request.

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    // TEACHING NOTES:
    // - Global ValidationPipe handles DTO validation automatically.
    // - whitelist: true strips properties not in the DTO (security!).
    // - transform: true converts payloads to DTO instances.
    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            transform: true,
            transformOptions: { enableImplicitConversion: true },
        }),
    );

    // TEACHING NOTES:
    // - Global filter catches HTTP exceptions to format them consistently.
    // - Demonstrate how this changes the default NestJS error JSON.
    app.useGlobalFilters(new HttpExceptionFilter());

    await app.listen(3000);
    console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
