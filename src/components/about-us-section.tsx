import Image from 'next/image';
import { GlassCard } from '@/components/ui/glass-card';

export function AboutUsSection() {
  return (
    <section id="about" className="w-full py-16 pt-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">Our Story</h1>
          <p className="mt-4 text-lg text-muted-foreground">The journey to a paperless future in healthcare.</p>
        </div>
        <GlassCard className="p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Born from Necessity</h2>
              <p className="text-muted-foreground mb-6">
                PaperlessHospital was founded in 2022 by a diverse team of clinicians, hospital administrators, and tech visionaries who shared a common frustration: the overwhelming burden of paperwork in modern healthcare. We saw firsthand how valuable time was being diverted from patient care to administrative tasks, and we knew there had to be a better way.
              </p>
              <p className="text-muted-foreground">
                Driven by a passion for innovation and a commitment to improving healthcare outcomes, we set out to create a solution that would not only digitize medical records but also intelligently automate and streamline the entire clinical documentation process. Our goal was to build a platform that was powerful yet intuitive, capable of integrating seamlessly into existing hospital workflows.
              </p>
            </div>
            <div className="relative h-80 rounded-lg overflow-hidden">
                <div className="jumbo absolute -inset-[10px]"></div>
                <Image
                    src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753398785/Gemini_Generated_Image_j3vplqj3vplqj3vp_fkpn6c.png"
                    alt="Our Team"
                    width={600}
                    height={400}
                    className="rounded-lg object-cover w-full h-full"
                    data-ai-hint="team collaboration"
                />
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
