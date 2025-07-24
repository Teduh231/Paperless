import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GlassCard } from '@/components/ui/glass-card';

export function HeroSection() {
  return (
    <section className="relative w-full flex items-center justify-center min-h-screen overflow-hidden pt-16">
      <div className="absolute inset-0 z-0">
        <div className="jumbo absolute -inset-[10px]"></div>
        <div className="wave-bg">
            <div className="wave"></div>
            <div className="wave"></div>
            <div className="wave"></div>
        </div>
      </div>
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-foreground leading-tight tracking-tighter">
          Faster Claims for Better Patient Care
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
          Our AI platform achieves this through features like AI medical scribes, automated document verification, and precise insurance budget control using grouper rates, optimizing the entire process for the benefit of both patients and healthcare providers.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg">Get Your Demo</Button>
        </div>
      </div>
    </section>
  );
}
