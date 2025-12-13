import { BeforeAfterSection } from '@/components/before-after-section';
import { CTASection } from '@/components/cta-section';
import { FAQSection } from '@/components/faq-section';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { HowItWorksSection } from '@/components/how-it-works-section';
import { PricingSection } from '@/components/pricing-section';
import { RequirementsSection } from '@/components/requirements-section';
import { StatsSection } from '@/components/stats-section';
import { TestimonialsSection } from '@/components/testimonials-section';

export default function HomePage() {
  return (
    <div className='min-h-screen bg-background'>
      <div
        className='absolute inset-0 opacity-[0.2] dark:opacity-[0.2] pointer-events-none'
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <BeforeAfterSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <PricingSection />
        {/* <RequirementsSection /> */}
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
