import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import type { Express } from 'express';
import {
  assertTestDatabaseUrl,
  createDb,
  type DatabaseClient,
  runMigrations,
  truncateTestDatabase,
} from '@event-booking/db';
import { createApp } from '../src/app.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: resolve(__dirname, '../../../.env') });

process.env.NODE_ENV = 'test';

export const TEST_JWT_SECRET = 'test-jwt-secret-key-at-least-32-chars-long';
export const TEST_JWT_EXPIRES_IN = '1h';

export function getTestDatabaseUrl(): string {
  const url = process.env.TEST_DATABASE_URL;
  if (!url) {
    throw new Error('TEST_DATABASE_URL must be set to run API integration tests.');
  }
  assertTestDatabaseUrl(url, 'test');
  return url;
}

export interface TestContext {
  app: Express;
  dbClient: DatabaseClient;
  connectionString: string;
  resetDb: () => Promise<void>;
  close: () => Promise<void>;
}

let migrationsApplied = false;

export async function createTestContext(): Promise<TestContext> {
  const connectionString = getTestDatabaseUrl();

  if (!migrationsApplied) {
    await runMigrations(connectionString);
    migrationsApplied = true;
  }

  const dbClient = createDb(connectionString);
  const app = createApp({
    db: dbClient.db,
    jwtSecret: TEST_JWT_SECRET,
    jwtExpiresIn: TEST_JWT_EXPIRES_IN,
    corsOrigin: 'http://localhost:5173',
  });

  return {
    app,
    dbClient,
    connectionString,
    resetDb: () => truncateTestDatabase(dbClient.db, connectionString),
    close: () => dbClient.close(),
  };
}
