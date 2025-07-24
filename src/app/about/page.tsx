import { AboutUsSection } from '@/components/about-us-section';
import { TeamSection } from '@/components/team-section';

export default function AboutPage() {
  return (
    <div className="space-y-32">
      <AboutUsSection />
      <TeamSection />
    </div>
  );
}
