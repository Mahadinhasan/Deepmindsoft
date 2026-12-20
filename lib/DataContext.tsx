'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as initialStaticData from './data';
import { SiteDatabase } from './db';
import { apiUrl } from './api';

type SafeSiteDatabase = Omit<SiteDatabase, 'admin'> & {
  admin?: { username: string };
};

interface DataContextType {
  data: SafeSiteDatabase;
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
  addItem: (collection: string, item: any) => Promise<boolean>;
  updateItem: (collection: string, id: string | number, item: any) => Promise<boolean>;
  deleteItem: (collection: string, id: string | number) => Promise<boolean>;
  updateCompanySocials: (data: Partial<typeof initialStaticData.companySocials>) => Promise<boolean>;
  updateHeroContent: (data: Partial<typeof initialStaticData.heroContent>) => Promise<boolean>;
  resetToDefaultSeed: () => Promise<boolean>;
}

const fallbackInitialState: SafeSiteDatabase = {
  services: initialStaticData.services,
  industries: initialStaticData.industries,
  products: initialStaticData.products,
  processSteps: initialStaticData.processSteps,
  techCategories: initialStaticData.techCategories,
  techMarquee: initialStaticData.techMarquee,
  portfolioItems: initialStaticData.portfolioItems,
  portfolioCategories: initialStaticData.portfolioCategories,
  testimonials: initialStaticData.testimonials,
  supportPlans: initialStaticData.supportPlans,
  pricingTiers: initialStaticData.pricingTiers,
  faqs: initialStaticData.faqs,
  blogPosts: initialStaticData.blogPosts,
  teamMembers: initialStaticData.teamMembers,
  jobListings: initialStaticData.jobListings,
  benefits: initialStaticData.benefits,
  companySocials: initialStaticData.companySocials,
  heroContent: initialStaticData.heroContent,
  inquiries: [],
  subscribers: [],
  updatedAt: new Date().toISOString(),
};

const DataContext = createContext<DataContextType>({
  data: fallbackInitialState,
  loading: false,
  error: null,
  refreshData: async () => {},
  addItem: async () => false,
  updateItem: async () => false,
  deleteItem: async () => false,
  updateCompanySocials: async () => false,
  updateHeroContent: async () => false,
  resetToDefaultSeed: async () => false,
});

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<SafeSiteDatabase>(fallbackInitialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const parseApiError = async (res: Response, fallback: string): Promise<string> => {
    try {
      const errJson = await res.json();
      return errJson?.detail || errJson?.error || errJson?.message || fallback;
    } catch {
      return fallback;
    }
  };

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(apiUrl('/api/admin/data'), { cache: 'no-store', credentials: 'include' });
      if (!res.ok) {
        const message = await parseApiError(res, `API request failed (${res.status})`);
        setError(message);
        console.warn('Could not fetch dynamic data, using local static data fallback:', message);
        return;
      }
      const json = await res.json();
      if (json.data) {
        setData((prev) => ({
          ...prev,
          ...json.data,
        }));
      }
    } catch (err: any) {
      console.warn('Could not fetch dynamic data, using local static data fallback:', err);
      setError(err?.message || 'Failed to fetch dynamic data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const addItem = async (collection: string, item: any): Promise<boolean> => {
    try {
      const res = await fetch(apiUrl('/api/admin/data'), {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collection, item }),
      });
      if (!res.ok) throw new Error(await parseApiError(res, 'Failed to create item'));
      await fetchData();
      return true;
    } catch (e: any) {
      setError(e?.message || 'Failed to create item');
      console.error(e);
      return false;
    }
  };

  const updateItem = async (collection: string, id: string | number, item: any): Promise<boolean> => {
    try {
      const res = await fetch(apiUrl('/api/admin/data'), {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collection, id, item }),
      });
      if (!res.ok) throw new Error(await parseApiError(res, 'Failed to update item'));
      await fetchData();
      return true;
    } catch (e: any) {
      setError(e?.message || 'Failed to update item');
      console.error(e);
      return false;
    }
  };

  const deleteItem = async (collection: string, id: string | number): Promise<boolean> => {
    try {
      const res = await fetch(apiUrl(`/api/admin/data?collection=${collection}&id=${encodeURIComponent(id)}`), {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) throw new Error(await parseApiError(res, 'Failed to delete item'));
      await fetchData();
      return true;
    } catch (e: any) {
      setError(e?.message || 'Failed to delete item');
      console.error(e);
      return false;
    }
  };

  const updateCompanySocials = async (singleData: Partial<typeof initialStaticData.companySocials>): Promise<boolean> => {
    try {
      const res = await fetch(apiUrl('/api/admin/data'), {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collection: 'companySocials', singleData }),
      });
      if (!res.ok) throw new Error(await parseApiError(res, 'Failed to update company socials'));
      await fetchData();
      return true;
    } catch (e: any) {
      setError(e?.message || 'Failed to update company socials');
      console.error(e);
      return false;
    }
  };

  const updateHeroContent = async (singleData: Partial<typeof initialStaticData.heroContent>): Promise<boolean> => {
    try {
      const res = await fetch(apiUrl('/api/admin/data'), {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collection: 'heroContent', singleData }),
      });
      if (!res.ok) throw new Error(await parseApiError(res, 'Failed to update hero content'));
      await fetchData();
      return true;
    } catch (e: any) {
      setError(e?.message || 'Failed to update hero content');
      console.error(e);
      return false;
    }
  };

  const resetToDefaultSeed = async (): Promise<boolean> => {
    try {
      const res = await fetch(apiUrl('/api/admin/data'), {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reset-seed' }),
      });
      if (!res.ok) throw new Error(await parseApiError(res, 'Failed to reset data'));
      await fetchData();
      return true;
    } catch (e: any) {
      setError(e?.message || 'Failed to reset data');
      console.error(e);
      return false;
    }
  };

  return (
    <DataContext.Provider
      value={{
        data,
        loading,
        error,
        refreshData: fetchData,
        addItem,
        updateItem,
        deleteItem,
        updateCompanySocials,
        updateHeroContent,
        resetToDefaultSeed,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useSiteData = () => useContext(DataContext);
