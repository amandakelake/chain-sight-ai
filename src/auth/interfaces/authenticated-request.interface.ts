import { Request } from 'express';
import type { ClerkSessionClaims } from './clerk-session-claims.interface';

export interface AuthenticatedRequest extends Request {
  auth?: ClerkSessionClaims;
}
