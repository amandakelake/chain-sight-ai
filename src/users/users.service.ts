import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { InjectDrizzle } from '../database/database.constants';
import type * as schema from '../database/schema';
import { users, type User } from '../database/schema/users';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectDrizzle() private readonly db: NodePgDatabase<typeof schema>) {}

  async createOrUpdate(clerkUserId: string, email: string, payload: CreateUserDto): Promise<User> {
    if (!clerkUserId) {
      throw new BadRequestException('Missing Clerk user id');
    }

    if (!email) {
      throw new BadRequestException('Missing email address');
    }

    const existing = await this.findByClerkUserId(clerkUserId);
    const now = new Date();

    if (existing) {
      const result = await this.db
        .update(users)
        .set({
          email,
          displayName: payload.displayName ?? existing.displayName,
          avatarUrl: payload.avatarUrl ?? existing.avatarUrl,
          lastLoginAt: now,
          updatedAt: now,
        })
        .where(eq(users.id, existing.id))
        .returning();

      const updated = result.at(0);
      if (!updated) {
        throw new Error('Failed to update user record');
      }

      return updated;
    }

    const insertResult = await this.db
      .insert(users)
      .values({
        clerkUserId,
        email,
        displayName: payload.displayName,
        avatarUrl: payload.avatarUrl,
        lastLoginAt: now,
      })
      .returning();

    const created = insertResult.at(0);
    if (!created) {
      throw new Error('Failed to create user record');
    }

    return created;
  }

  async findByClerkUserId(clerkUserId: string): Promise<User | null> {
    if (!clerkUserId) {
      return null;
    }

    const record = await this.db.query.users.findFirst({
      where: eq(users.clerkUserId, clerkUserId),
    });

    return record ?? null;
  }

  async updateCurrentUser(clerkUserId: string, payload: UpdateUserDto): Promise<User> {
    const existing = await this.findByClerkUserId(clerkUserId);
    if (!existing) {
      throw new NotFoundException('User not found');
    }

    const result = await this.db
      .update(users)
      .set({
        displayName: payload.displayName ?? existing.displayName,
        avatarUrl: payload.avatarUrl ?? existing.avatarUrl,
        updatedAt: new Date(),
      })
      .where(eq(users.id, existing.id))
      .returning();

    const updated = result.at(0);
    if (!updated) {
      throw new Error('Failed to update user record');
    }

    return updated;
  }

  async deleteByClerkId(clerkUserId: string): Promise<void> {
    const existing = await this.findByClerkUserId(clerkUserId);
    if (!existing) {
      throw new NotFoundException('User not found');
    }

    await this.db.delete(users).where(eq(users.id, existing.id));
  }
}
