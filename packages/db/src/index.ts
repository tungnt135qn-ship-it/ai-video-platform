import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema/index.js';

const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/ai_video_platform';

// Disable prefetch as it is not supported in transactions / Supabase poolers
export const client = postgres(connectionString, { prepare: false });
export const db = drizzle(client, { schema });

export * from 'drizzle-orm';
export * as schema from './schema/index.js';
