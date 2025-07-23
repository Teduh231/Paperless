import { AboutUsSection } from '@/components/about-us-section';
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { TeamSection } from '@/components/team-section';

export default function AboutPage() {
  return (
    <div className="pt-32 space-y-32">
      <AnimateOnScroll>
        <AboutUsSection />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <TeamSection />
      </AnimateOnScroll>
    </div>
  );
}
