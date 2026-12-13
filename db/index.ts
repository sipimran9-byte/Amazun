import { drizzle } from 'drizzle-orm/netlify-db';
import * as schema from './schema.js';

function connectDatabase() {
  return drizzle({ schema });
}

let database: ReturnType<typeof connectDatabase> | undefined;

export function getDatabase() {
  return database ??= connectDatabase();
}
