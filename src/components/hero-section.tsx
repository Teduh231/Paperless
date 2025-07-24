import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PortfolioSection } from './portfolio-section';

export function HeroSection() {
  return (
    <section className="relative w-full flex flex-col items-center justify-center min-h-screen overflow-hidden text-white pt-24">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753359720/gemini_generated_image_3zmefo3zmefo3zme_720_y3jg3l.jpg"
          alt="Hospital background"
          layout="fill"
          objectFit="cover"
          className="z-0"
          data-ai-hint="hospital building"
        />
        <div className="absolute inset-0 bg-black/60 z-10"></div>
      </div>
      <div className="wave-bg">
          <div className="wave"></div>
          <div className="wave"></div>
          <div className="wave"></div>
      </div>
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center flex-grow flex flex-col justify-center">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tighter">
          Faster Claims for Better Patient Care
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg text-white/80">
          Our AI platform achieves this through features like AI medical scribes, automated document verification, and precise insurance budget control using grouper rates, optimizing the entire process for the benefit of both patients and healthcare providers.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg">Get Your Demo</Button>
        </div>
      </div>
      <div className="relative z-20 w-full pb-16">
        <PortfolioSection />
      </div>
    </section>
  );
}
