import { Pool, PoolConfig } from 'pg';
import { hashPassword } from './auth';
import {
  services,
  industries,
  products,
  processSteps,
  techCategories,
  techMarquee,
  portfolioItems,
  portfolioCategories,
  testimonials,
  supportPlans,
  pricingTiers,
  faqs,
  blogPosts,
  teamMembers,
  jobListings,
  benefits,
  companySocials,
  heroContent,
} from './data';

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  budget?: string;
  message: string;
  status: 'new' | 'read' | 'replied' | 'archived';
  createdAt: string;
}

export interface Subscriber {
  id: string;
  email: string;
  subscribedAt: string;
}

export interface AdminCredentials {
  username: string;
  passwordHash: string;
  salt?: string;
}

export interface SiteDatabase {
  services: typeof services;
  industries: typeof industries;
  products: typeof products;
  processSteps: typeof processSteps;
  techCategories: typeof techCategories;
  techMarquee: typeof techMarquee;
  portfolioItems: typeof portfolioItems;
  portfolioCategories: typeof portfolioCategories;
  testimonials: typeof testimonials;
  supportPlans: typeof supportPlans;
  pricingTiers: typeof pricingTiers;
  faqs: typeof faqs;
  blogPosts: typeof blogPosts;
  teamMembers: typeof teamMembers;
  jobListings: typeof jobListings;
  benefits: typeof benefits;
  companySocials: typeof companySocials;
  heroContent: typeof heroContent;
  inquiries: Inquiry[];
  subscribers: Subscriber[];
  admin: AdminCredentials;
  updatedAt: string;
}

const SITE_STORE_KEY = 'deepmind_main_data';

const globalForPg = globalThis as unknown as {
  __deepmindPgPool?: Pool;
  __deepmindSchemaPromise?: Promise<void>;
};

function buildPoolConfig(): PoolConfig {
  const useSsl = process.env.PGSSL === 'true';
  const ssl = useSsl ? { rejectUnauthorized: false } : undefined;

  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl,
    };
  }

  return {
    host: process.env.PGHOST || 'localhost',
    port: Number(process.env.PGPORT || 5432),
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD,
    database: process.env.PGDATABASE,
    ssl,
  };
}

export function getPool(): Pool {
  if (!globalForPg.__deepmindPgPool) {
    globalForPg.__deepmindPgPool = new Pool(buildPoolConfig());
  }
  return globalForPg.__deepmindPgPool;
}

export async function ensureSchema(): Promise<void> {
  if (!globalForPg.__deepmindSchemaPromise) {
    const pool = getPool();
    globalForPg.__deepmindSchemaPromise = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS site_store (
          key TEXT PRIMARY KEY,
          value JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await pool.query(`
        CREATE TABLE IF NOT EXISTS inquiries (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT DEFAULT '',
          company TEXT DEFAULT '',
          service TEXT DEFAULT '',
          budget TEXT DEFAULT '',
          message TEXT NOT NULL,
          status TEXT NOT NULL DEFAULT 'new',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await pool.query(`
        CREATE TABLE IF NOT EXISTS subscribers (
          id TEXT PRIMARY KEY,
          email TEXT NOT NULL UNIQUE,
          subscribed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
    })().catch((err) => {
      globalForPg.__deepmindSchemaPromise = undefined;
      throw err;
    });
  }
  return globalForPg.__deepmindSchemaPromise;
}

export function getInitialSeedData(): SiteDatabase {
  return {
    services: JSON.parse(JSON.stringify(services)),
    industries: JSON.parse(JSON.stringify(industries)),
    products: JSON.parse(JSON.stringify(products)),
    processSteps: JSON.parse(JSON.stringify(processSteps)),
    techCategories: JSON.parse(JSON.stringify(techCategories)),
    techMarquee: JSON.parse(JSON.stringify(techMarquee)),
    portfolioItems: JSON.parse(JSON.stringify(portfolioItems)),
    portfolioCategories: JSON.parse(JSON.stringify(portfolioCategories)),
    testimonials: JSON.parse(JSON.stringify(testimonials)),
    supportPlans: JSON.parse(JSON.stringify(supportPlans)),
    pricingTiers: JSON.parse(JSON.stringify(pricingTiers)),
    faqs: JSON.parse(JSON.stringify(faqs)),
    blogPosts: JSON.parse(JSON.stringify(blogPosts)),
    teamMembers: JSON.parse(JSON.stringify(teamMembers)),
    jobListings: JSON.parse(JSON.stringify(jobListings)),
    benefits: JSON.parse(JSON.stringify(benefits)),
    companySocials: JSON.parse(JSON.stringify(companySocials)),
    heroContent: JSON.parse(JSON.stringify(heroContent)),
    inquiries: [
      {
        id: 'inq-seed-1',
        name: 'Tanvir Hossain',
        email: 'tanvir@apexfin.com.bd',
        phone: '+880 1819-234567',
        company: 'Apex Financial Services Ltd.',
        service: 'ERP Solutions',
        budget: '৳5 Lakh - ৳10 Lakh (BDT)',
        message: 'Looking for a custom multi-branch accounting and ERP solution with bKash API integration and audit compliance.',
        status: 'new',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 'inq-seed-2',
        name: 'Mahmuda Akhter',
        email: 'm.akhter@carepoint-dhaka.org',
        phone: '+880 1711-987654',
        company: 'CarePoint Health Diagnostic',
        service: 'Custom Software',
        budget: '৳3 Lakh - ৳5 Lakh (BDT)',
        message: 'We need to upgrade our patient diagnostic management software with SMS automated reports for Dhaka and Chittagong centers.',
        status: 'read',
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      },
    ],
    subscribers: [
      {
        id: 'sub-1',
        email: 'ceo@techstartupbd.com',
        subscribedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 'sub-2',
        email: 'info@dhakalogistics.com',
        subscribedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      },
    ],
    admin: (() => {
      const adminUser = process.env.ADMIN_USERNAME || 'deepmind@gmail.com';
      const adminPass = process.env.ADMIN_PASSWORD || '241320@';
      const { hash, salt } = hashPassword(adminPass);
      return {
        username: adminUser,
        passwordHash: hash,
        salt,
      };
    })(),
    updatedAt: new Date().toISOString(),
  };
}

function mergeMissingSeedKeys(parsed: Partial<SiteDatabase>): { data: SiteDatabase; changed: boolean } {
  const seed = getInitialSeedData();
  let changed = false;

  for (const key of Object.keys(seed) as Array<keyof SiteDatabase>) {
    if (parsed[key] === undefined) {
      (parsed as Record<string, unknown>)[key] = seed[key];
      changed = true;
    }
  }

  if (parsed.companySocials) {
    for (const sKey of Object.keys(seed.companySocials) as Array<keyof typeof seed.companySocials>) {
      if (parsed.companySocials[sKey] === undefined) {
        (parsed.companySocials as Record<string, unknown>)[sKey] = seed.companySocials[sKey];
        changed = true;
      }
    }
  }

  if (parsed.heroContent) {
    for (const hKey of Object.keys(seed.heroContent) as Array<keyof typeof seed.heroContent>) {
      if (parsed.heroContent[hKey] === undefined) {
        (parsed.heroContent as Record<string, unknown>)[hKey] = seed.heroContent[hKey];
        changed = true;
      }
    }
  } else {
    parsed.heroContent = JSON.parse(JSON.stringify(seed.heroContent));
    changed = true;
  }

  return { data: parsed as SiteDatabase, changed };
}

async function seedRelationalTables(data: SiteDatabase): Promise<void> {
  const pool = getPool();

  for (const inq of data.inquiries || []) {
    await pool.query(
      `INSERT INTO inquiries (id, name, email, phone, company, service, budget, message, status, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       ON CONFLICT (id) DO NOTHING`,
      [
        inq.id,
        inq.name,
        inq.email,
        inq.phone || '',
        inq.company || '',
        inq.service || '',
        inq.budget || '',
        inq.message,
        inq.status,
        inq.createdAt,
      ]
    );
  }

  for (const sub of data.subscribers || []) {
    await pool.query(
      `INSERT INTO subscribers (id, email, subscribed_at)
       VALUES ($1, $2, $3)
       ON CONFLICT (email) DO NOTHING`,
      [sub.id, sub.email, sub.subscribedAt]
    );
  }
}

export async function readDatabaseAsync(): Promise<SiteDatabase> {
  try {
    await ensureSchema();
    const pool = getPool();
    const res = await pool.query<{ value: Partial<SiteDatabase> }>(
      'SELECT value FROM site_store WHERE key = $1 LIMIT 1',
      [SITE_STORE_KEY]
    );

    if (res.rows.length === 0) {
      const seed = getInitialSeedData();
      await writeDatabaseAsync(seed);
      await seedRelationalTables(seed);
      return seed;
    }

    const { data, changed } = mergeMissingSeedKeys(res.rows[0].value);
    if (changed) {
      await writeDatabaseAsync(data);
    }
    return data;
  } catch (error) {
    console.error('Error reading PostgreSQL database, returning initial seed data:', error);
    return getInitialSeedData();
  }
}

export async function writeDatabaseAsync(data: SiteDatabase): Promise<boolean> {
  try {
    await ensureSchema();
    const pool = getPool();
    data.updatedAt = new Date().toISOString();

    await pool.query(
      `INSERT INTO site_store (key, value, updated_at)
       VALUES ($1, $2::jsonb, $3)
       ON CONFLICT (key) DO UPDATE
       SET value = EXCLUDED.value, updated_at = EXCLUDED.updated_at`,
      [SITE_STORE_KEY, JSON.stringify(data), data.updatedAt]
    );

    return true;
  } catch (error) {
    console.error('Error writing to PostgreSQL database:', error);
    return false;
  }
}

export async function insertInquiry(inquiry: Inquiry): Promise<void> {
  await ensureSchema();
  const pool = getPool();
  await pool.query(
    `INSERT INTO inquiries (id, name, email, phone, company, service, budget, message, status, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     ON CONFLICT (id) DO NOTHING`,
    [
      inquiry.id,
      inquiry.name,
      inquiry.email,
      inquiry.phone || '',
      inquiry.company || '',
      inquiry.service || '',
      inquiry.budget || '',
      inquiry.message,
      inquiry.status,
      inquiry.createdAt,
    ]
  );
}

export async function insertSubscriber(sub: Subscriber): Promise<void> {
  await ensureSchema();
  const pool = getPool();
  await pool.query(
    `INSERT INTO subscribers (id, email, subscribed_at)
     VALUES ($1, $2, $3)
     ON CONFLICT (email) DO NOTHING`,
    [sub.id, sub.email, sub.subscribedAt]
  );
}
