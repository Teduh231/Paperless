import { ClientsSection } from '@/components/clients-section';
import { CtaSection } from '@/components/cta-section';
import { FeaturesSection } from '@/components/features-section';
import { HeroSection } from '@/components/hero-section';
import { PortfolioSection } from '@/components/portfolio-section';
import { SolutionsSection } from '@/components/solutions-section';
import { YoutubeSection } from '@/components/youtube-section';
import { Header } from '@/components/header';

export default function Home() {
  return (
    <div className="flex flex-col items-center overflow-x-hidden">
      <Header />
      <HeroSection />
      <div className="w-full">
        <ClientsSection />
      </div>
      <div className="container">
        <FeaturesSection />
        <SolutionsSection />
      </div>
      <div className="w-full">
        <YoutubeSection />
      </div>
      <PortfolioSection />
      <div className="w-full">
        <CtaSection />
      </div>
    </div>
  );
}
