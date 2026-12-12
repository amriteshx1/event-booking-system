import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { sql } from 'drizzle-orm';
import { createDb } from './client.js';
import { events, users } from './schema.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: resolve(__dirname, '../../../.env') });

function daysFromNow(days: number, hourUtc = 18): Date {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() + days);
  date.setUTCHours(hourUtc, 0, 0, 0);
  return date;
}

async function seed(): Promise<void> {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL environment variable is required to seed.');
  }

  const dbName = new URL(connectionString).pathname.replace(/^\//, '');
  if (dbName.toLowerCase().endsWith('_test')) {
    throw new Error(
      `Refusing to run development seed against test database "${dbName}".`
    );
  }

  const { db, close } = createDb(connectionString);

  try {
    const adminName = process.env.SEED_ADMIN_NAME ?? 'System Admin';
    const adminEmail = (
      process.env.SEED_ADMIN_EMAIL ?? 'admin@eventbooking.local'
    )
      .trim()
      .toLowerCase();
    const adminPassword =
      process.env.SEED_ADMIN_PASSWORD ?? 'Admin123!ChangeMe';

    const userName = process.env.SEED_USER_NAME ?? 'Demo User';
    const userEmail = (
      process.env.SEED_USER_EMAIL ?? 'user@eventbooking.local'
    )
      .trim()
      .toLowerCase();
    const userPassword = process.env.SEED_USER_PASSWORD ?? 'User123!ChangeMe';

    const seedUsers = [
      {
        name: adminName,
        email: adminEmail,
        passwordHash: await bcrypt.hash(adminPassword, 10),
        role: 'ADMIN' as const,
      },
      {
        name: userName,
        email: userEmail,
        passwordHash: await bcrypt.hash(userPassword, 10),
        role: 'USER' as const,
      },
    ];

    let insertedUsers = 0;
    for (const candidate of seedUsers) {
      const existing = await db
        .select({ id: users.id })
        .from(users)
        .where(sql`lower(${users.email}) = ${candidate.email}`)
        .limit(1);

      if (existing.length === 0) {
        await db.insert(users).values(candidate);
        insertedUsers += 1;
      }
    }

    const sampleEvents = [
      {
        eventCode: 'CONC-2027-01',
        name: 'Midnight Echoes Live Concert',
        venue: 'Grand Arena Auditorium',
        category: 'concert',
        dateTime: daysFromNow(14, 19),
        ticketPrice: '79.50',
        seatsAvailable: 120,
      },
      {
        eventCode: 'CONF-2027-01',
        name: 'Full-Stack Engineering Summit',
        venue: 'Metro Convention Center',
        category: 'conference',
        dateTime: daysFromNow(21, 9),
        ticketPrice: '199.00',
        seatsAvailable: 250,
      },
      {
        eventCode: 'SPRT-2027-01',
        name: 'City Championship Finals',
        venue: 'National Sports Stadium',
        category: 'sports',
        dateTime: daysFromNow(10, 17),
        ticketPrice: '45.00',
        seatsAvailable: 80,
      },
      {
        eventCode: 'THTR-2027-01',
        name: 'The Glass Horizon',
        venue: 'Royal Civic Theatre',
        category: 'theatre',
        dateTime: daysFromNow(30, 18),
        ticketPrice: '62.00',
        seatsAvailable: 45,
      },
      {
        eventCode: 'CONC-2027-02',
        name: 'Acoustic Unplugged Evening',
        venue: 'Harbor Pavilion',
        category: 'concert',
        dateTime: daysFromNow(7, 20),
        ticketPrice: '55.00',
        seatsAvailable: 0,
      },
      {
        eventCode: 'CONF-2027-02',
        name: 'Cloud Architecture & Distributed Systems Day',
        venue: 'Tech Park Hall B',
        category: 'conference',
        dateTime: daysFromNow(45, 10),
        ticketPrice: '149.99',
        seatsAvailable: 150,
      },
    ];

    let insertedEvents = 0;
    for (const candidate of sampleEvents) {
      const normalizedCode = candidate.eventCode.trim().toLowerCase();
      const existing = await db
        .select({ id: events.id })
        .from(events)
        .where(sql`lower(${events.eventCode}) = ${normalizedCode}`)
        .limit(1);

      if (existing.length === 0) {
        await db.insert(events).values(candidate);
        insertedEvents += 1;
      }
    }

    console.log(
      `Seed complete on "${dbName}": inserted ${insertedUsers} user(s) and ${insertedEvents} event(s).`
    );
  } finally {
    await close();
  }
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
