import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';
import { Request } from 'express';

// TEACHING NOTES:
// 1. Guards determine *permission* (CanActivate?).
// 2. They run AFTER middleware but BEFORE interceptors/pipes.
// 3. This one checks a specific header 'x-admin'.

@Injectable()
export class AdminDeleteGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest<Request>();
        const isAdmin = request.headers['x-admin'] === 'true';

        // TEACHING NOTES:
        // - If we return false, Nest throws 403 Forbidden automatically.
        // - We can also throw explicitly to provide a custom message.
        if (!isAdmin) {
            throw new ForbiddenException('You must be an admin to delete profiles!');
        }

        return true;
    }
}
