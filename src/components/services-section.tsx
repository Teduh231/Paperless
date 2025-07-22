import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import Image from "next/image";

export function ServicesSection() {
    return (
        <section id="services" className="w-full py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold text-foreground">Penyuplai Tenaga Ahli Programmer Kesehatan</h1>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Kami mengkhususkan diri dalam menyediakan tenaga ahli programmer yang berpengalaman serta implementasi kecerdasan artifisial (AI) di rumah sakit.
                        </p>
                        <div className="mt-8">
                            <Button size="lg">Jadwalkan Meeting</Button>
                        </div>
                    </div>
                    <GlassCard className="p-4 relative group cursor-pointer overflow-hidden rounded-2xl">
                        <Image 
                            src="https://placehold.co/600x400.png"
                            alt="Visi dan perkenalan founder"
                            width={600}
                            height={400}
                            className="rounded-lg w-full h-auto"
                            data-ai-hint="youtube thumbnail"
                        />
                         <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/80"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>
                        </div>
                    </GlassCard>
                </div>
            </div>
        </section>
    );
}
