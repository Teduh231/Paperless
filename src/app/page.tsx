import { HeroSection } from '@/components/hero-section';
import { FeaturesSection } from '@/components/features-section';
import { SolutionsSection } from '@/components/solutions-section';
import { ClientsSection } from '@/components/clients-section';
import { CtaSection } from '@/components/cta-section';
import { BenefitsSection } from '@/components/benefits-section';
import { YoutubeSection } from '@/components/youtube-section';
import { PortfolioSection } from '@/components/portfolio-section';

export default function Home() {
  return (
    <div className="flex flex-col items-center overflow-x-hidden space-y-32">
      <HeroSection />
      <ClientsSection />
      <FeaturesSection />
      <SolutionsSection />
      <YoutubeSection />
      <PortfolioSection />
      <BenefitsSection />
      <CtaSection />
    </div>
  );
}
