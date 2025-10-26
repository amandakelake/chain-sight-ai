import { Controller, Get, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { AuthUser } from './auth/decorators/auth-user.decorator';
import { ClerkAuthGuard } from './auth/guards/clerk-auth.guard';
import type { ClerkSessionClaims } from './auth/interfaces/clerk-session-claims.interface';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('auth/me')
  @UseGuards(ClerkAuthGuard)
  getProfile(@AuthUser() user?: ClerkSessionClaims) {
    return {
      userId: user?.sub ?? null,
      sessionId: user?.sid ?? null,
      email: user?.email ?? null,
    };
  }
}
