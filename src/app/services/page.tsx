import { ChallengesSection } from '@/components/challenges-section';
import { ServicesSection } from '@/components/services-section';

export default function ServicesPage() {
  return (
    <div className="pt-32 space-y-32">
      <ServicesSection />
      <ChallengesSection />
    </div>
  );
}
