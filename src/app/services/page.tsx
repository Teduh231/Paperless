import { BenefitsSection } from '@/components/benefits-section';
import { ChallengesSection } from '@/components/challenges-section';
import { PortfolioSection } from '@/components/portfolio-section';
import { ServicesSection } from '@/components/services-section';

export default function ServicesPage() {
  return (
    <div className="pt-32 space-y-32 container">
      <ServicesSection />
      <ChallengesSection />
      <BenefitsSection />
      <PortfolioSection />
    </div>
  );
}
