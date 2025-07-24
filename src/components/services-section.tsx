import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";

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
                            <Button size="lg" className="glass-button">Jadwalkan Meeting</Button>
                        </div>
                    </div>
                    <GlassCard className="p-2 aspect-w-16 aspect-h-9">
                        <iframe 
                            className="w-full h-full rounded-lg"
                            src="https://www.youtube.com/embed/vV3P9yZ4mks?si=fhvhcxEZ6oC7LSIE" 
                            title="YouTube video player" 
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                            referrerPolicy="strict-origin-when-cross-origin" 
                            allowFullScreen>
                        </iframe>
                    </GlassCard>
                </div>
            </div>
        </section>
    );
}
