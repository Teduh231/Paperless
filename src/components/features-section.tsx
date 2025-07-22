import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, HeartPulse, Stethoscope, FlaskConical, Pill, Ambulance } from "lucide-react";

const features = [
  {
    icon: <Users className="w-8 h-8 text-blue-600" />,
    title: "Manajemen Pasien",
    description: "Kelola data pasien secara lengkap, mulai dari pendaftaran hingga riwayat medis."
  },
  {
    icon: <HeartPulse className="w-8 h-8 text-blue-600" />,
    title: "Manajemen IGD",
    description: "Proses triase, penanganan, dan pemantauan pasien gawat darurat yang cepat dan akurat."
  },
  {
    icon: <Stethoscope className="w-8 h-8 text-blue-600" />,
    title: "Manajemen Rawat Jalan",
    description: "Jadwalkan, catat, dan kelola semua kunjungan pasien rawat jalan dengan mudah."
  },
  {
    icon: <FlaskConical className="w-8 h-8 text-blue-600" />,
    title: "Manajemen Laboratorium",
    description: "Integrasi penuh dengan sistem laboratorium untuk hasil tes yang cepat dan terpusat."
  },
  {
    icon: <Pill className="w-8 h-8 text-blue-600" />,
    title: "Manajemen Farmasi",
    description: "Kontrol stok obat, resep elektronik, dan integrasi dengan rekam medis pasien."
  },
  {
    icon: <Ambulance className="w-8 h-8 text-blue-600" />,
    title: "Rekam Medis Elektronik",
    description: "Akses data medis pasien secara aman, terpusat, dan paperless di seluruh unit."
  }
]

export function FeaturesSection() {
  return (
    <section id="fitur" className="w-full py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Fitur Unggulan</h2>
          <p className="mt-4 text-lg text-muted-foreground">Semua yang Anda butuhkan untuk operasional rumah sakit modern.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="relative bg-card text-center p-6 transition-all duration-300 hover:bg-card/90 hover:-translate-y-2 shadow-md overflow-hidden">
              <div className="absolute inset-0 z-0">
                <div className="jumbo absolute -inset-[10px]"></div>
              </div>
              <div className="relative z-10">
                <CardHeader className="items-center">
                  <div className="p-4 bg-blue-600/10 rounded-full mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-foreground">{feature.title}</CardTitle>
                </CardHeader>
                <CardDescription className="text-muted-foreground">
                  {feature.description}
                </CardDescription>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
