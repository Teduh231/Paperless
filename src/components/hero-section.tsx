import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative w-full flex flex-col items-center justify-center bg-background text-foreground pt-32 pb-16">
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center flex-grow flex flex-col justify-center">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tighter">
          Faster Claims for Better Patient Care
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
          Our AI platform achieves this through features like AI medical scribes, automated document verification, and precise insurance budget control using grouper rates, optimizing the entire process for the benefit of both patients and healthcare providers.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg">Get Your Demo</Button>
          <Button size="lg" variant="outline">Learn More</Button>
        </div>
      </div>
    </section>
  );
}
