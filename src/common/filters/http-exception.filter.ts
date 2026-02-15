import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
} from '@nestjs/common';
import { Request, Response } from 'express';

// TEACHING NOTES:
// 1. @Catch(HttpException) tells Nest to use this filter for HTTP exceptions.
// 2. Explain ArgumentsHost abstracts the context (HTTP, RPC, etc.).
// 3. Show how we customize the JSON response structure.

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: HttpException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();
        const status = exception.getStatus();
        const exceptionResponse = exception.getResponse();

        // TEACHING NOTES:
        // - We standardize the error format here for all endpoints.
        // - timestamp and path help debugging.

        const errorBody = typeof exceptionResponse === 'string'
            ? { message: exceptionResponse }
            : (exceptionResponse as object);

        response.status(status).json({
            ...errorBody,
            statusCode: status,
            timestamp: new Date().toISOString(),
            path: request.url,
        });
    }
}
