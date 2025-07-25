
import Image from 'next/image';

export function AboutUsSection() {
  return (
    <section 
      id="about" 
      className="relative w-full h-[100vh] flex items-center justify-center text-white text-center"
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
          <h1 className="text-4xl md:text-5xl font-bold">About Us: PaperlessHospital.ID</h1>
          <p className="mt-6 text-lg font-bold text-gray-200">
            At PaperlessHospital.ID, we believe technology is the key to revolutionizing healthcare. We are a team of passionate innovators, dedicated to improving efficiency, accuracy, and the quality of patient care in hospitals and clinics across Indonesia.
          </p>
          <div className="grid md:grid-cols-2 gap-8 mt-10 text-left">
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm border border-white/20">
              <h3 className="text-2xl font-bold mb-2">Our Mission</h3>
              <p className="text-gray-300">
                Our mission is to empower healthcare facilities with leading digital solutions that optimize clinical workflows, enhance the precision of medical documentation, and ensure insurance claim compliance. We aim to reduce the administrative burden, allowing medical professionals to focus fully on what matters most: caring for patients.
              </p>
            </div>
            <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm border border-white/20">
              <h3 className="text-2xl font-bold mb-2">Our Vision</h3>
              <p className="text-gray-300">
                We envision a future where every hospital and clinic in Indonesia operates at maximum efficiency, supported by smart, intuitive, and integrated technology. PaperlessHospital.ID is here to realize that vision, building a better and more responsive healthcare ecosystem for all.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
