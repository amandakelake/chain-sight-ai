export interface ClerkSessionClaims extends Record<string, unknown> {
  sub: string;
  sid?: string;
  email?: string;
}
