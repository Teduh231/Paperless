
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
                    <GlassCard className="p-2 aspect-w-16 aspect-h-12">
                        <iframe 
                            className="w-full h-full rounded-lg"
                            src="https://www.youtube.com/embed/sKmNkXbFv98?si=PpOfJN0-kSPIbfMO" 
                            title="YouTube video player" 
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                            referrerPolicy="strict-origin-when-cross-origin" 
                            allowFullScreen>
                        </iframe>
                    </GlassCard>
                    <GlassCard className="p-2 aspect-w-16 aspect-h-12">
                        <iframe 
                            className="w-full h-full rounded-lg"
                            src="https://www.youtube.com/embed/XbXZ413O_9E?si=wKhbl4SN6JtLbqpq" 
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
    )
}

