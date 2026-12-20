import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import MissionSection from '@/components/sections/MissionSection';
import WhyUsSection from '@/components/sections/WhyUsSection';
import ServicesSection from '@/components/sections/ServicesSection';
import IndustriesSection from '@/components/sections/IndustriesSection';
import ProductsSection from '@/components/sections/ProductsSection';
import ProcessSection from '@/components/sections/ProcessSection';
import TechStackSection from '@/components/sections/TechStackSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import StatsSection from '@/components/sections/StatsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import SupportPlansSection from '@/components/sections/SupportPlansSection';
import PricingSection from '@/components/sections/PricingSection';
import FAQSection from '@/components/sections/FAQSection';
import BlogSection from '@/components/sections/BlogSection';
import TeamSection from '@/components/sections/TeamSection';
import CareersSection from '@/components/sections/CareersSection';
import ContactSection from '@/components/sections/ContactSection';
import NewsletterSection from '@/components/sections/NewsletterSection';

import { services, faqs, companySocials } from '@/lib/data';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://deepmindsoft.tech').replace('://www.', '://');

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': `${siteUrl}/#organization`,
        name: 'Deepmind soft',
        url: siteUrl,
        logo: `${siteUrl}/logo.png`,
        image: `${siteUrl}/logo.png`,
        slogan: 'Technology You Can Trust',
        description:
          'Custom software, ERP, CRM, SaaS, e-commerce website, and mobile app development company in Dhaka, Bangladesh.',
        email: companySocials.email,
        telephone: companySocials.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: companySocials.address,
          addressLocality: 'Dhaka',
          addressRegion: 'Dhaka',
          addressCountry: 'BD',
        },
        areaServed: ['BD', 'Worldwide'],
        knowsAbout: [
          'Custom Software Development',
          'ERP & CRM Solutions',
          'E-Commerce Website Development',
          'Mobile App Development',
          'SaaS Platforms',
          'bKash & Nagad Payment Integration',
        ],
        sameAs: [
          companySocials.facebook,
          companySocials.instagram,
          companySocials.linkedin,
          companySocials.github,
          companySocials.twitter,
          companySocials.youtube,
        ].filter(Boolean),
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Deepmind soft',
        publisher: { '@id': `${siteUrl}/#organization` },
        inLanguage: 'en-US',
      },
      {
        '@type': 'ItemList',
        '@id': `${siteUrl}/#services`,
        name: 'Deepmind soft Services',
        itemListElement: services.map((s, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'Service',
            name: s.title,
            description: s.description,
            provider: { '@id': `${siteUrl}/#organization` },
          },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      {/* 1. Hero */}
      <HeroSection />
      {/* 2. About */}
      <AboutSection />
      {/* 3. Mission */}
      <MissionSection />
      {/* 4. Why Choose Us */}
      <WhyUsSection />
      {/* 5. Services */}
      <ServicesSection />
      {/* 6. Industries */}
      <IndustriesSection />
      {/* 7. Products */}
      <ProductsSection />
      {/* 8. Process */}
      <ProcessSection />
      {/* 9. Tech Stack */}
      <TechStackSection />
      {/* 10. Portfolio */}
      <PortfolioSection />
      {/* 11. Stats */}
      <StatsSection />
      {/* 12. Testimonials */}
      <TestimonialsSection />
      {/* 13. Support Plans */}
      <SupportPlansSection />
      {/* 14. Pricing */}
      <PricingSection />
      {/* 15. FAQ */}
      <FAQSection />
      {/* 16. Blog */}
      <BlogSection />
      {/* 17. Team */}
      <TeamSection />
      {/* 18. Careers */}
      <CareersSection />
      {/* 19. Contact */}
      <ContactSection />
      {/* 20. Newsletter */}
      <NewsletterSection />
      <Footer />
    </main>
  );
}
