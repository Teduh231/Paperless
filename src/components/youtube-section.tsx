import { GlassCard } from "@/components/ui/glass-card";
import Image from "next/image";
import { PlayCircle } from "lucide-react";

const videos = [
    {
        image: "https://placehold.co/600x400.png",
        alt: "Ringkasan Alur Kerja Internal Rumah Sakit Lewat AI",
        "data-ai-hint": "youtube thumbnail"
    },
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <PlayCircle className="w-20 h-20 text-white/80" />
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </section>
    )
}
