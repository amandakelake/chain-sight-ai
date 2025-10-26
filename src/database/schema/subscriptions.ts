import { boolean, integer, pgTable, serial, text, timestamp, varchar } from 'drizzle-orm/pg-core';

export const subscriptions = pgTable('subscriptions', {
  id: serial('id').primaryKey(),
  ownerId: integer('owner_id').notNull(),
  targetAddress: varchar('target_address', { length: 64 }).notNull(),
  chainId: varchar('chain_id', { length: 32 }).notNull(),
  eventType: varchar('event_type', { length: 64 }).notNull(),
  metadata: text('metadata'),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
});
