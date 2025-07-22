import Link from "next/link";
import { Hospital, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 mt-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-t-2xl bg-secondary p-8 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <Link href="/" className="flex items-center gap-2" prefetch={false}>
                <Hospital className="h-7 w-7 text-blue-600" />
                <span className="text-xl font-bold text-foreground">Liquid Paperless</span>
              </Link>
              <p className="text-muted-foreground text-sm">
                Transformasi digital untuk layanan kesehatan yang lebih efisien dan terintegrasi.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Navigasi</h3>
              <ul className="space-y-2">
                <li><Link href="#fitur" className="text-sm text-muted-foreground hover:text-foreground transition">Fitur</Link></li>
                <li><Link href="#solusi" className="text-sm text-muted-foreground hover:text-foreground transition">Solusi</Link></li>
                <li><Link href="#klien" className="text-sm text-muted-foreground hover:text-foreground transition">Klien</Link></li>
                <li><Link href="#kontak" className="text-sm text-muted-foreground hover:text-foreground transition">Kontak</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition">Privacy Policy</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition">Terms of Service</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Ikuti Kami</h3>
              <div className="flex space-x-4">
                <Link href="#" className="text-muted-foreground hover:text-blue-600 transition"><Facebook size={20} /></Link>
                <Link href="#" className="text-muted-foreground hover:text-blue-600 transition"><Twitter size={20} /></Link>
                <Link href="#" className="text-muted-foreground hover:text-blue-600 transition"><Instagram size={20} /></Link>
                <Link href="#" className="text-muted-foreground hover:text-blue-600 transition"><Linkedin size={20} /></Link>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Liquid Paperless. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
