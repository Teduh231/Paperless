import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import Image from "next/image";

export function ServicesSection() {
    return (
        <section id="services" className="w-full py-16 relative text-white pt-32">
            <Image
                src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753395021/Gemini_Generated_Image_msxxcjmsxxcjmsxx_ikob7n.png"
                alt="Healthcare programmers"
                layout="fill"
                objectFit="cover"
                className="z-0"
                data-ai-hint="programmers healthcare"
            />
            <div className="absolute inset-0 bg-black/60 z-10"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold">Penyuplai Tenaga Ahli Programmer Kesehatan</h1>
                        <p className="mt-4 text-lg text-gray-200">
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
