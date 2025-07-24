import { Button } from "./ui/button";
import { GlassCard } from "./ui/glass-card";

const challenges = [
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-foreground">
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
                <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                <path d="M10 12h.01" />
                <path d="M14 12h.01" />
                <path d="M12 10v.01" />
                <path d="M12 14v.01" />
            </svg>
        ),
        text: "Punya SIMRS Tapi Tidak Terimplementasi dengan Baik",
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-foreground">
                <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"></path>
                <rect x="9" y="12" width="6" height="4" rx="1" />
            </svg>
        ),
        text: "SIMRS Tidak Memenuhi Kebutuhan Medis dan Manajemen",
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-foreground">
                <path d="m3.3 3.3 17.4 17.4" />
                <path d="M8.2 13.5A6 6 0 0 0 14.5 8" />
                <path d="M14.5 14.5a6 6 0 0 0-6.3-5.8" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m4.9 4.9 1.4 1.4" />
                <path d="m17.6 17.6 1.4 1.4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
            </svg>
        ),
        text: "Risiko Besar Saat Ingin Mengganti SIMRS",
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-foreground">
                <rect width="14" height="20" x="5" y="2" rx="2" ry="2"></rect>
                <path d="M12 18h.01"></path>
                <path d="M12 6L12 6" />
                <path d="M12 10L12 10" />
                <path d="M12 14L12 14" />
                <path d="M8 6h8" />
                <path d="M8 10h8" />
            </svg>
        ),
        text: "Tampilan SIMRS Kurang Menarik dan User Journey Terlalu Rumit",
    },
]

export function ChallengesSection() {
    return (
        <section className="w-full py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    {challenges.map((challenge, index) => (
                        <GlassCard key={index} className="p-6 flex items-center gap-6">
                            <div className="bg-primary/20 p-4 rounded-lg">{challenge.icon}</div>
                            <p className="text-lg font-medium text-foreground">{challenge.text}</p>
                        </GlassCard>
                    ))}
                </div>
                <div className="text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground">KAMI BERHASIL! MEWUJUDKAN...</h2>
                    <p className="mt-4 max-w-4xl mx-auto text-lg text-muted-foreground">
                        AI untuk membantu mengubah obrolan dokter dan pasien otomatis langsung mengisi data CPPT, resep, dan resum di SIMRS. Dokter lebih hemat waktu 5-8 menit per pasien dengan memanfaatkan AI yang tim programer kami tempel di SIMRS klien.
                    </p>
                    <div className="mt-8">
                        <Button size="lg" className="glass-button">Jadwalkan Meeting</Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
