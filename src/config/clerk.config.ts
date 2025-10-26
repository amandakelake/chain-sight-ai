import { registerAs } from '@nestjs/config';

export interface ClerkConfig {
  secretKey: string;
  publishableKey: string;
  issuer: string;
  authorizedParties: string[];
}

const toArray = (value?: string): string[] =>
  value
    ?.split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0) ?? [];

export default registerAs(
  'clerk',
  (): ClerkConfig => ({
    secretKey: process.env.CLERK_SECRET_KEY ?? '',
    publishableKey: process.env.CLERK_PUBLISHABLE_KEY ?? '',
    issuer: process.env.CLERK_JWT_ISSUER ?? 'https://clerk.your-domain.com',
    authorizedParties: toArray(process.env.CLERK_AUTHORIZED_PARTIES),
  }),
);
