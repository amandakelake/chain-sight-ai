import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { ClerkSessionClaims } from '../interfaces/clerk-session-claims.interface';
import type { AuthenticatedRequest } from '../interfaces/authenticated-request.interface';

export const AuthUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): ClerkSessionClaims | undefined => {
    const request = ctx.switchToHttp().getRequest<AuthenticatedRequest>();
    return request.auth;
  },
);
