import { boolean, jsonb, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const products = pgTable('catalog_products', {
  id: text().primaryKey(),
  details: jsonb().$type<Record<string, unknown>>(),
  deleted: boolean().notNull().default(false),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const stores = pgTable('catalog_stores', {
  id: text().primaryKey(),
  details: jsonb().$type<Record<string, unknown>>().notNull(),
});
