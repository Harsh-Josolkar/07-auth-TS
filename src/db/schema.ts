//tables define honge

import {
  text,
  boolean,
  pgTable,
  varchar,
  uuid,
  timestamp,
} from 'drizzle-orm/pg-core';

export const userTable = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  firstName: varchar('first_name', { length: 45 }).notNull(),
  LastName: varchar('last_name', { length: 45 }),
  email: varchar('email', { length: 322 }).notNull().unique(),
  emailVerified: boolean('email_verified').default(false).notNull(),
  password: varchar('password', { length: 66 }),
  salt: text('salt'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').$onUpdate(() => new Date()),
});
