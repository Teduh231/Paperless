
import Image from 'next/image';
import { GlassCard } from '@/components/ui/glass-card';

export function AboutUsSection() {
  return (
    <section id="about" className="w-full py-24 pt-32 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">Tentang Kami: PaperlessHospital.ID</h1>
        </div>
        <GlassCard className="p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-muted-foreground mb-6">
                Di PaperlessHospital.ID, kami percaya bahwa teknologi adalah kunci untuk merevolusi layanan kesehatan. Kami adalah tim inovator yang bersemangat, berdedikasi untuk meningkatkan efisiensi, akurasi, dan kualitas perawatan pasien di rumah sakit dan klinik di seluruh Indonesia.
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Misi Kami</h3>
                  <p className="text-muted-foreground">
                    Misi kami adalah memberdayakan fasilitas kesehatan dengan solusi digital terdepan yang mengoptimalkan alur kerja klinis, meningkatkan presisi dokumentasi medis, dan memastikan kepatuhan klaim asuransi. Kami bertujuan untuk mengurangi beban administratif, memungkinkan para profesional medis untuk fokus sepenuhnya pada yang terpenting: merawat pasien.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Visi Kami</h3>
                  <p className="text-muted-foreground">
                    Kami membayangkan masa depan di mana setiap rumah sakit dan klinik di Indonesia beroperasi dengan efisiensi maksimal, didukung oleh teknologi cerdas yang intuitif dan terintegrasi. PaperlessHospital.ID hadir untuk mewujudkan visi tersebut, membangun ekosistem kesehatan yang lebih baik dan lebih responsif untuk semua.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative h-80 rounded-lg overflow-hidden">
                <div className="jumbo absolute -inset-[10px]"></div>
                <Image
                    src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753398785/Gemini_Generated_Image_j3vplqj3vplqj3vp_fkpn6c.png"
                    alt="Our Team"
                    width={600}
                    height={400}
                    className="rounded-lg object-cover w-full h-full"
                    data-ai-hint="team collaboration"
                />
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
