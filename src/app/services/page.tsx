import { BenefitsSection } from '@/components/benefits-section';
import { ChallengesSection } from '@/components/challenges-section';
import { ContactFormSection } from '@/components/contact-form-section';
import { PortfolioSection } from '@/components/portfolio-section';
import { ServicesSection } from '@/components/services-section';

export default function ServicesPage() {
  return (
    <div className="pt-32 space-y-32">
      <ServicesSection />
      <ChallengesSection />
      <BenefitsSection />
      <PortfolioSection />
      <ContactFormSection />
    </div>
  );
}
