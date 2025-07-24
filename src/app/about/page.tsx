import { AboutUsSection } from '@/components/about-us-section';
import { TeamSection } from '@/components/team-section';

export default function AboutPage() {
  return (
    <div className="pt-32 space-y-32 container">
      <AboutUsSection />
      <TeamSection />
    </div>
  );
}
