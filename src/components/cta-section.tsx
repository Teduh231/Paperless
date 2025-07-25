import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section id="kontak" className="w-full py-16 pb-64 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="jumbo absolute -inset-[10px]"></div>
        <div className="wave-bg">
            <div className="wave"></div>
            <div className="wave"></div>
            <div className="wave"></div>
        </div>
      </div>
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Start Optimizing Your Workflow Today – Get Started with PaperlessHospital!</h2>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" className="glass-button">Get Started</Button>
          <Button size="lg" className="glass-button">Get Your Demo</Button>
        </div>
      </div>
    </section>
  );
}
