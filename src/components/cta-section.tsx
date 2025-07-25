import { Button } from "@/components/ui/button";
import Image from "next/image";

export function CtaSection() {
  return (
    <section id="kontak" className="w-full py-16 pb-32 relative overflow-hidden text-white">
      <div className="absolute inset-0 z-0">
         <Image
          src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753410973/Gemini_Generated_Image_dug3bcdug3bcdug3_kpsu7p.png"
          alt="CTA Background"
          layout="fill"
          objectFit="cover"
          className="z-0"
          data-ai-hint="abstract technology"
        />
        <div className="absolute inset-0 bg-black/60 z-10"></div>
      </div>
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16">
        <h2 className="text-3xl md:text-4xl font-bold">Start Optimizing Your Workflow Today – Get Started with PaperlessHospital!</h2>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" className="glass-button">Get Started</Button>
          <Button size="lg" className="glass-button">Get Your Demo</Button>
        </div>
      </div>
    </section>
  );
}
