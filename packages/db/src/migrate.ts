import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { createDb } from './client.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const MIGRATIONS_FOLDER = resolve(__dirname, '../drizzle');

export async function runMigrations(connectionString: string): Promise<void> {
  const { db, close } = createDb(connectionString);
  try {
    await migrate(db, { migrationsFolder: MIGRATIONS_FOLDER });
  } finally {
    await close();
  }
}

const isMainModule =
  process.argv[1] && resolve(process.argv[1]) === resolve(__filename);

if (isMainModule) {
  dotenv.config({ path: resolve(__dirname, '../../../.env') });

  const useTestDb = process.argv.includes('--test');
  const connectionString = useTestDb
    ? process.env.TEST_DATABASE_URL
    : process.env.DATABASE_URL;

  if (!connectionString) {
    console.error(
      `Missing ${useTestDb ? 'TEST_DATABASE_URL' : 'DATABASE_URL'} environment variable.`
    );
    process.exit(1);
  }

  runMigrations(connectionString)
    .then(() => {
      const dbName = new URL(connectionString).pathname.replace(/^\//, '');
      console.log(`Migrations applied successfully to "${dbName}".`);
    })
    .catch((err) => {
      console.error('Migration failed:', err);
      process.exit(1);
    });
}
