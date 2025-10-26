import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Post,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { AuthUser } from '../auth/decorators/auth-user.decorator';
import { ClerkAuthGuard } from '../auth/guards/clerk-auth.guard';
import type { ClerkSessionClaims } from '../auth/interfaces/clerk-session-claims.interface';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersService } from './users.service';

@Controller('users')
@UseGuards(ClerkAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async createOrSync(
    @AuthUser() auth: ClerkSessionClaims | undefined,
    @Body() body: CreateUserDto,
  ) {
    const { sub, email } = this.ensureAuth(auth);
    return this.usersService.createOrUpdate(sub, email, body);
  }

  @Get('me')
  async getProfile(@AuthUser() auth: ClerkSessionClaims | undefined) {
    const { sub } = this.ensureAuth(auth);
    return this.usersService.findByClerkUserId(sub);
  }

  @Patch('me')
  async updateProfile(
    @AuthUser() auth: ClerkSessionClaims | undefined,
    @Body() body: UpdateUserDto,
  ) {
    const { sub } = this.ensureAuth(auth);
    return this.usersService.updateCurrentUser(sub, body);
  }

  @Delete('me')
  async remove(@AuthUser() auth: ClerkSessionClaims | undefined) {
    const { sub } = this.ensureAuth(auth);
    await this.usersService.deleteByClerkId(sub);
    return { success: true };
  }

  private ensureAuth(auth?: ClerkSessionClaims) {
    if (!auth?.sub) {
      throw new UnauthorizedException('Missing authenticated user');
    }

    return { sub: auth.sub, email: auth.email ?? '' };
  }
}
