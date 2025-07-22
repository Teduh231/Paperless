import Link from "next/link";
import { Youtube, Instagram, Linkedin } from "lucide-react";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="relative z-10 mt-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-t-2xl bg-secondary p-8 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4 md:col-span-2">
              <Link href="/" className="flex items-center gap-2" prefetch={false}>
                <Image 
                  src="https://placehold.co/50x50.png"
                  alt="Paperless Hospital Logo"
                  width={40}
                  height={40}
                  data-ai-hint="logo hospital"
                />
                <span className="text-xl font-bold text-foreground">PaperlessHospital</span>
              </Link>
              <p className="text-muted-foreground text-sm">
                Artificial Intelligence Implementer in Hospitals
              </p>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Address</h3>
                <p className="text-sm text-muted-foreground">Jalan Ngasem III, No.8 , Pudak Payung, Banyumanik, Kota Semarang</p>
                <p className="text-sm text-muted-foreground">+6285296113088 (Wa Only)</p>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-muted-foreground transition hover:text-foreground">Home</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground transition hover:text-foreground">Blog</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground transition hover:text-foreground">About Us</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Ikuti Kami</h3>
              <div className="flex space-x-4">
                <Link href="#" className="text-muted-foreground transition hover:text-primary"><Youtube size={20} /></Link>
                <Link href="#" className="text-muted-foreground transition hover:text-primary"><Instagram size={20} /></Link>
                <Link href="#" className="text-muted-foreground transition hover:text-primary"><Linkedin size={20} /></Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
