import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { ClientsSection } from '@/components/clients-section';
import { CtaSection } from '@/components/cta-section';
import { FeaturesSection } from '@/components/features-section';
import { HeroSection } from '@/components/hero-section';
import { SolutionsSection } from '@/components/solutions-section';
import { YoutubeSection } from '@/components/youtube-section';

export default function Home() {
  return (
    <div className="flex flex-col items-center overflow-x-hidden">
      <AnimateOnScroll>
        <HeroSection />
      </AnimateOnScroll>
      <AnimateOnScroll className="w-full">
        <ClientsSection />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <FeaturesSection />
      </AnimateOnScroll>
      <AnimateOnScroll>
        <SolutionsSection />
      </AnimateOnScroll>
      <AnimateOnScroll className="w-full">
        <YoutubeSection />
      </AnimateOnScroll>
      <AnimateOnScroll className="w-full">
        <CtaSection />
      </AnimateOnScroll>
    </div>
  );
}
