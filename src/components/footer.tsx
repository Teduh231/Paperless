import Link from "next/link";
import { Youtube, Instagram, Linkedin } from "lucide-react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="relative z-10 bg-accent text-white pt-24">
      <div className="wave-bg -top-20">
          <div className="wave"></div>
          <div className="wave"></div>
          <div className="wave"></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="flex items-center gap-2" prefetch={false}>
              <Image 
                src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753352428/paperless-logo_1_o7mppb.jpg"
                alt="Paperless Hospital Logo"
                width={40}
                height={40}
                data-ai-hint="logo hospital"
                className="bg-white rounded-md"
              />
              <span className="text-xl font-bold">PaperlessHospital</span>
            </Link>
            <p className="text-sm text-white/80">
              Artificial Intelligence Implementer in Hospitals
            </p>
            <div>
              <h3 className="font-semibold mb-2">Address</h3>
              <p className="text-sm text-white/80">Jalan Ngasem III, No.8 , Pudak Payung, Banyumanik, Kota Semarang</p>
              <p className="text-sm text-white/80">+6285296113088 (Wa Only)</p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-white/80 transition hover:text-white">Home</Link></li>
              <li><Link href="/blog" className="text-sm text-white/80 transition hover:text-white">Blog</Link></li>
              <li><Link href="/about" className="text-sm text-white/80 transition hover:text-white">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Ikuti Kami</h3>
            <div className="flex space-x-4">
              <Link href="#" className="text-white/80 transition hover:text-white"><Youtube size={20} /></Link>
              <Link href="#" className="text-white/80 transition hover:text-white"><Instagram size={20} /></Link>
              <Link href="#" className="text-white/80 transition hover:text-white"><Linkedin size={20} /></Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
