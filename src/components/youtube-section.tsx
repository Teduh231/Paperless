
import { GlassCard } from "@/components/ui/glass-card";
import Image from "next/image";

const videos = [
    {
        image: "https://placehold.co/600x400.png",
        alt: "Implementasi Ambient AI Medical Scribe",
        "data-ai-hint": "youtube thumbnail"
    }
]

export function YoutubeSection() {
    return (
        <section className="w-full py-16 bg-muted">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className="aspect-w-16 aspect-h-9">
                        <iframe 
                            className="w-full h-full rounded-lg"
                            src="https://www.youtube.com/embed/sKmNkXbFv98?si=PpOfJN0-kSPIbfMO" 
                            title="YouTube video player" 
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                            referrerPolicy="strict-origin-when-cross-origin" 
                            allowFullScreen>
                        </iframe>
                    </div>
                    {videos.map((video, index) => (
                        <GlassCard key={index} className="p-4 relative group cursor-pointer overflow-hidden rounded-2xl transition-transform duration-300 hover:scale-105">
                            <Image 
                                src={video.image}
                                alt={video.alt}
                                width={600}
                                height={400}
                                className="rounded-lg w-full h-auto"
                                data-ai-hint={video['data-ai-hint']}
                            />
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    )
}
