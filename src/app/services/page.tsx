import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { BenefitsSection } from '@/components/benefits-section';
import { ChallengesSection } from '@/components/challenges-section';
import { PortfolioSection } from '@/components/portfolio-section';
import { ServicesSection } from '@/components/services-section';

export default function ServicesPage() {
  return (
    <div className="pt-32 space-y-32">
      <AnimateOnScroll>
        <ServicesSection />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <ChallengesSection />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <BenefitsSection />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <PortfolioSection />
      </AnimateOnScroll>
    </div>
  );
}
