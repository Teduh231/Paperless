'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription } from '@/components/ui/sheet';
import { Menu, Hospital } from 'lucide-react';

const navLinks = [
  { href: '#fitur', label: 'Fitur' },
  { href: '#solusi', label: 'Solusi' },
  { href: '#klien', label: 'Klien Kami' },
  { href: '#kontak', label: 'Hubungi Kami' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mt-4 flex h-16 items-center justify-between rounded-2xl bg-background/80 border backdrop-blur-lg px-6 shadow-lg">
          <Link href="/" className="flex items-center gap-2" prefetch={false}>
            <Hospital className="h-7 w-7 text-blue-600" />
            <span className="text-xl font-bold text-foreground">Liquid Paperless</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                prefetch={false}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:flex items-center">
            <Button>Demo</Button>
          </div>
          <div className="lg:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6 text-foreground" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background/80 backdrop-blur-xl">
                <SheetHeader>
                  <SheetTitle>
                    <Link href="/" className="flex items-center gap-2 mb-4" prefetch={false}>
                      <Hospital className="h-7 w-7 text-blue-600" />
                      <span className="text-xl font-bold text-foreground">Liquid Paperless</span>
                    </Link>
                  </SheetTitle>
                  <SheetDescription>
                    Navigate through the features of Liquid Paperless.
                  </SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-6 p-6">
                  <nav className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-lg font-medium text-muted-foreground hover:text-foreground transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                        prefetch={false}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                  <Button className="mt-4 w-full">Demo</Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
