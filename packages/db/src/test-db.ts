import { sql } from 'drizzle-orm';
import type { Database } from './client.js';

const ALLOWED_TEST_HOSTS = new Set(['localhost', '127.0.0.1', '::1', 'postgres']);

/**
 * Verifies that destructive test-database operations can only execute
 * against an explicit local test database when NODE_ENV === 'test'.
 */
export function assertTestDatabaseUrl(
  connectionString: string,
  nodeEnv: string | undefined = process.env.NODE_ENV
): string {
  if (nodeEnv !== 'test') {
    throw new Error(
      `Refusing test database cleanup: NODE_ENV must be "test" (received "${nodeEnv ?? 'undefined'}").`
    );
  }

  let parsed: URL;
  try {
    parsed = new URL(connectionString);
  } catch {
    throw new Error('Refusing test database cleanup: invalid database URL.');
  }

  const dbName = parsed.pathname.replace(/^\//, '').trim();
  const normalizedDbName = dbName.toLowerCase();

  if (!dbName || !normalizedDbName.endsWith('_test')) {
    throw new Error(
      `Refusing test database cleanup: database name "${dbName}" must end with "_test".`
    );
  }

  if (
    normalizedDbName.includes('prod') ||
    normalizedDbName.includes('dev')
  ) {
    throw new Error(
      `Refusing test database cleanup: database name "${dbName}" appears to target a non-test environment.`
    );
  }

  const hostname = parsed.hostname.toLowerCase();
  if (!ALLOWED_TEST_HOSTS.has(hostname)) {
    throw new Error(
      `Refusing test database cleanup: host "${hostname}" is not an allowed local test host.`
    );
  }

  if (
    process.env.DATABASE_URL &&
    connectionString === process.env.DATABASE_URL
  ) {
    throw new Error(
      'Refusing test database cleanup: target connection matches DATABASE_URL.'
    );
  }

  return dbName;
}

/**
 * Safely truncates all application tables in the test database after
 * validating both the configured URL and the live PostgreSQL database name.
 */
export async function truncateTestDatabase(
  db: Database,
  connectionString: string
): Promise<void> {
  const expectedDbName = assertTestDatabaseUrl(connectionString);

  const result = await db.execute<{ current_database: string }>(
    sql`SELECT current_database() AS current_database`
  );
  const liveDbName = result.rows[0]?.current_database;

  if (
    !liveDbName ||
    liveDbName !== expectedDbName ||
    !liveDbName.toLowerCase().endsWith('_test')
  ) {
    throw new Error(
      `Refusing test database cleanup: connected database "${liveDbName ?? 'unknown'}" does not match expected test database "${expectedDbName}".`
    );
  }

  await db.execute(
    sql`TRUNCATE TABLE bookings, events, users RESTART IDENTITY CASCADE`
  );
}
