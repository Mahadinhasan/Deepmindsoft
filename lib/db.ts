import fs from 'fs';
import path from 'path';
import { supabaseAdmin } from './supabase';
import {
  services,
  industries,
  products,
  processSteps,
  techCategories,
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

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

export function getInitialSeedData(): SiteDatabase {
  return {
    services: JSON.parse(JSON.stringify(services)),
    industries: JSON.parse(JSON.stringify(industries)),
    products: JSON.parse(JSON.stringify(products)),
    processSteps: JSON.parse(JSON.stringify(processSteps)),
    techCategories: JSON.parse(JSON.stringify(techCategories)),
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
    admin: {
      username: 'deepmind',
      passwordHash: 'be9eeb2dd5fdfb37f353c80d3cbac214cbb9fd98fc58fa1af9695b9a7404433381f75b6510e170983f93d1772e942d6bdfe2f512e266eb1f37b239cd4209ed4d',
      salt: 'bf2b36f8c1fe5a8dc8c5c157e7624cf7',
    },
    updatedAt: new Date().toISOString(),
  };
}


export function readDatabase(): SiteDatabase {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(DB_FILE)) {
      const seed = getInitialSeedData();
      fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), 'utf-8');
      return seed;
    }

    const content = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(content);

    // Merge any missing keys from initial seed if structure changes
    const seed = getInitialSeedData();
    let needsRewrite = false;
    for (const key of Object.keys(seed) as Array<keyof SiteDatabase>) {
      if (parsed[key] === undefined) {
        (parsed as any)[key] = (seed as any)[key];
        needsRewrite = true;
      }
    }

    if (parsed.companySocials) {
      for (const sKey of Object.keys(seed.companySocials) as Array<keyof typeof seed.companySocials>) {
        if (parsed.companySocials[sKey] === undefined) {
          (parsed.companySocials as any)[sKey] = (seed.companySocials as any)[sKey];
          needsRewrite = true;
        }
      }
    }

    if (parsed.heroContent) {
      for (const hKey of Object.keys(seed.heroContent) as Array<keyof typeof seed.heroContent>) {
        if (parsed.heroContent[hKey] === undefined) {
          (parsed.heroContent as any)[hKey] = (seed.heroContent as any)[hKey];
          needsRewrite = true;
        }
      }
    } else {
      parsed.heroContent = JSON.parse(JSON.stringify(seed.heroContent));
      needsRewrite = true;
    }

    if (needsRewrite) {
      fs.writeFileSync(DB_FILE, JSON.stringify(parsed, null, 2), 'utf-8');
    }

    return parsed as SiteDatabase;
  } catch (error) {
    console.error('Error reading DB file, returning initial seed data:', error);
    return getInitialSeedData();
  }
}

export async function readDatabaseAsync(): Promise<SiteDatabase> {
  try {
    const { data, error } = await supabaseAdmin
      .from('site_store')
      .select('value')
      .eq('key', 'deepmind_main_data')
      .single();

    if (!error && data?.value) {
      try {
        if (!fs.existsSync(DATA_DIR)) {
          fs.mkdirSync(DATA_DIR, { recursive: true });
        }
        fs.writeFileSync(DB_FILE, JSON.stringify(data.value, null, 2), 'utf-8');
      } catch {
        // Continue with Supabase data
      }
      return data.value as SiteDatabase;
    }
  } catch {
    // Continue with local file
  }
  return readDatabase();
}

export function writeDatabase(data: SiteDatabase): boolean {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    data.updatedAt = new Date().toISOString();
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');

    // Asynchronously replicate to Supabase cloud if table exists
    (async () => {
      try {
        await supabaseAdmin.from('site_store').upsert({
          key: 'deepmind_main_data',
          value: data,
          updated_at: new Date().toISOString(),
        });
      } catch {
        // Silently continue if Supabase table is not yet created
      }
    })();

    return true;
  } catch (error) {
    console.error('Error writing to DB file:', error);
    return false;
  }
}

export async function syncToSupabaseCloud(): Promise<{ success: boolean; message: string; details?: any }> {
  try {
    const localData = readDatabase();
    const { error } = await supabaseAdmin.from('site_store').upsert({
      key: 'deepmind_main_data',
      value: localData,
      updated_at: new Date().toISOString(),
    });

    if (error) {
      return {
        success: false,
        message: `Supabase Table not ready: ${error.message}. Please run the schema SQL in Supabase SQL Editor.`,
        details: error,
      };
    }

    // Also sync inquiries if any
    if (localData.inquiries?.length) {
      try {
        await supabaseAdmin.from('inquiries').upsert(
          localData.inquiries.map((inq) => ({
            id: inq.id,
            name: inq.name,
            email: inq.email,
            phone: inq.phone || '',
            company: inq.company || '',
            service: inq.service || '',
            budget: inq.budget || '',
            message: inq.message,
            status: inq.status,
            created_at: inq.createdAt,
          }))
        );
      } catch {}
    }

    // Also sync subscribers if any
    if (localData.subscribers?.length) {
      try {
        await supabaseAdmin.from('subscribers').upsert(
          localData.subscribers.map((s) => ({
            id: s.id,
            email: s.email,
            subscribed_at: s.subscribedAt,
          }))
        );
      } catch {}
    }

    return { success: true, message: 'Successfully synchronized all site data to Supabase Cloud!' };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Failed to sync with Supabase Cloud' };
  }
}

