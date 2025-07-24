
import { Button } from '@/components/ui/button';
import { PortfolioSection } from './portfolio-section';

export function HeroSection() {
  return (
    <section 
      className="relative w-full bg-cover bg-center bg-no-repeat text-white h-[80vh] flex flex-col" 
      style={{ backgroundImage: "url('https://res.cloudinary.com/dxxtngqrt/image/upload/v1753352109/Ai-generated_Hospital_thprml.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/60 z-10"></div>
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center flex-grow flex flex-col justify-center">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tighter">
          Faster Claims for Better Patient Care
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-200">
          Our AI platform achieves this through features like AI medical scribes, automated document verification, and precise insurance budget control using grouper rates, optimizing the entire process for the benefit of both patients and healthcare providers.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg">Get Your Demo</Button>
          <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-black">Learn More</Button>
        </div>
      </div>
      <div className="relative z-20 w-full mt-16 pb-[100px]">
        <PortfolioSection />
      </div>
    </section>
  );
}
