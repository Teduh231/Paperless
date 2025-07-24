
import Image from 'next/image';

export function AboutUsSection() {
  return (
    <section 
      id="about" 
      className="relative w-full min-h-[80vh] py-24 flex items-center justify-center text-white text-center"
    >
      <div className="absolute inset-0">
        <Image
          src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753400225/Gemini_Generated_Image_o3s049o3s049o3s0_jl8znq.png"
          alt="About us background"
          layout="fill"
          objectFit="cover"
          className="z-0"
          data-ai-hint="team meeting"
        />
        <div className="absolute inset-0 bg-black/60 z-10"></div>
      </div>
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold">Tentang Kami: PaperlessHospital.ID</h1>
          <p className="mt-6 text-lg text-gray-200">
            Di PaperlessHospital.ID, kami percaya bahwa teknologi adalah kunci untuk merevolusi layanan kesehatan. Kami adalah tim inovator yang bersemangat, berdedikasi untuk meningkatkan efisiensi, akurasi, dan kualitas perawatan pasien di rumah sakit dan klinik di seluruh Indonesia.
          </p>
          <div className="grid md:grid-cols-2 gap-8 mt-10 text-left">
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm border border-white/20">
              <h3 className="text-2xl font-bold mb-2">Misi Kami</h3>
              <p className="text-gray-300">
                Misi kami adalah memberdayakan fasilitas kesehatan dengan solusi digital terdepan yang mengoptimalkan alur kerja klinis, meningkatkan presisi dokumentasi medis, dan memastikan kepatuhan klaim asuransi. Kami bertujuan untuk mengurangi beban administratif, memungkinkan para profesional medis untuk fokus sepenuhnya pada yang terpenting: merawat pasien.
              </p>
            </div>
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm border border-white/20">
              <h3 className="text-2xl font-bold mb-2">Visi Kami</h3>
              <p className="text-gray-300">
                Kami membayangkan masa depan di mana setiap rumah sakit dan klinik di Indonesia beroperasi dengan efisiensi maksimal, didukung oleh teknologi cerdas yang intuitif dan terintegrasi. PaperlessHospital.ID hadir untuk mewujudkan visi tersebut, membangun ekosistem kesehatan yang lebih baik dan lebih responsif untuk semua.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
