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

export default function Home() {
  return (
    <main className="min-h-screen">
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
