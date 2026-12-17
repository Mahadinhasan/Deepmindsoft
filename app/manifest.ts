import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Deepmind soft | Technology You Can Trust',
    short_name: 'Deepmind soft',
    description:
      'Premier custom software, ERP, CRM, SaaS, mobile app, and e-commerce development company in Dhaka, Bangladesh.',
    start_url: '/',
    display: 'standalone',
    background_color: '#060913',
    theme_color: '#8B5CF6',
    icons: [
      {
        src: '/logo.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  };
}
