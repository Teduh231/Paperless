import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import Image from "next/image";

const benefits = [
  {
    title: "Advanced Technology",
    description: "Kami menggunakan teknologi terbaru untuk memastikan sistem yang aman, efisien, dan ramah pengguna."
  },
  {
    title: "Experienced Team",
    description: "Tim ahli kami memiliki pengalaman luas dalam pengembangan dan implementasi sistem informasi rumah sakit."
  },
  {
    title: "Customization",
    description: "Layanan kami dapat disesuaikan dengan kebutuhan spesifik rumah sakit dan klinik Anda."
  },
  {
    title: "Support & Training",
    description: "Kami menyediakan dukungan teknis dan pelatihan berkelanjutan untuk memastikan keberhasilan implementasi."
  },
]

export function BenefitsSection() {
  return (
    <section id="benefits" className="w-full py-16 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Kenapa Harus PaperlessHospital.ID</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative">
                <div className="absolute top-0 left-0 w-24 h-24 bg-primary/20 rounded-2xl -translate-x-4 -translate-y-4 -z-10"></div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-secondary/20 rounded-2xl translate-x-4 translate-y-4 -z-10"></div>
                <Image
                    src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753361629/Gemini_Generated_Image_pxrym4pxrym4pxry_jjhrrk.png"
                    alt="Team working"
                    width={600}
                    height={400}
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
        <div className="text-center mt-12">
            <Button size="lg" className="bg-background/60 text-foreground border border-white/20 shadow-lg backdrop-blur-lg hover:bg-background/80">Jadwalkan Meeting</Button>
        </div>
      </div>
    </section>
  );
}
