import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import Image from "next/image";

const benefits = [
  {
    title: "Advanced Technology",
    description: "We use the latest technology to ensure a secure, efficient, and user-friendly system."
  },
  {
    title: "Experienced Team",
    description: "Our expert team has extensive experience in the development and implementation of hospital information systems."
  },
  {
    title: "Customization",
    description: "Our services can be tailored to the specific needs of your hospital and clinic."
  },
  {
    title: "Support & Training",
    description: "We provide ongoing technical support and training to ensure successful implementation."
  },
]

export function BenefitsSection() {
  return (
    <section id="benefits" className="w-full py-16 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Why Choose PaperlessHospital.ID</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative">
                <div className="absolute top-0 left-0 w-24 h-24 bg-primary/20 rounded-2xl -translate-x-4 -translate-y-4 -z-10"></div>
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-secondary/20 rounded-2xl translate-x-4 translate-y-4 -z-10"></div>
                <Image
                    src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753361629/Gemini_Generated_Image_pxrym4pxrym4pxry_jjhrrk.png"
                    alt="Team working"
                    width={500}
                    height={350}
                    className="rounded-2xl relative z-10"
                    data-ai-hint="team collaboration"
                />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {benefits.map((benefit, index) => (
                    <div key={index}>
                        <h3 className="text-xl font-bold text-foreground mb-2">{benefit.title}</h3>
                        <p className="text-muted-foreground">{benefit.description}</p>
                    </div>
                ))}
            </div>
        </div>
        <div className="text-center mt-10">
            <Button size="lg" className="glass-button bg-secondary hover:bg-secondary/80">Schedule a Meeting</Button>
        </div>
      </div>
    </section>
  );
}
