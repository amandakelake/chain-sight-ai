import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { verifyToken, type VerifyTokenOptions } from '@clerk/backend';
import clerkConfig from '../config/clerk.config';
import type { ClerkSessionClaims } from './interfaces/clerk-session-claims.interface';

type VerifyTokenOptionsWithIssuer = VerifyTokenOptions & { issuer?: string };

@Injectable()
export class ClerkService {
  constructor(
    @Inject(clerkConfig.KEY)
    private readonly config: ConfigType<typeof clerkConfig>,
  ) {}

  async verifySessionToken(token: string): Promise<ClerkSessionClaims> {
    try {
      const options: VerifyTokenOptionsWithIssuer = {
        secretKey: this.config.secretKey,
        issuer: this.config.issuer,
      };

      if (this.config.authorizedParties.length > 0) {
        options.authorizedParties = this.config.authorizedParties;
      }

      const verified = await verifyToken(token, options);
      return verified.payload as ClerkSessionClaims;
    } catch (error) {
      throw new UnauthorizedException('Invalid Clerk token', { cause: error });
    }
  }
}
