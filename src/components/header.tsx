
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Homepage' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      {
        'bg-transparent': !hasScrolled,
        'bg-background/80 backdrop-blur-lg border-b': hasScrolled,
      }
    )}>
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2" prefetch={false}>
            <Image 
                src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753352428/paperless-logo_1_o7mppb.jpg"
                alt="Paperless Hospital Logo"
                width={32}
                height={32}
                data-ai-hint="logo hospital"
                className="bg-white rounded-md"
              />
            <span className={cn("text-xl font-bold", hasScrolled ? 'text-foreground' : 'text-white')}>Paperless Hospital</span>
          </Link>
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  hasScrolled ? 'text-muted-foreground hover:text-foreground' : 'text-white/80 hover:text-white'
                  )}
                prefetch={false}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:flex items-center">
            <Button>Get Your Demo</Button>
          </div>
          <div className="lg:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className={cn(hasScrolled ? 'text-foreground' : 'text-white hover:bg-white/10')}>
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background/80 backdrop-blur-xl">
                <SheetHeader>
                    <Link href="/" className="flex items-center gap-2 mb-4" prefetch={false} onClick={() => setIsMenuOpen(false)}>
                      <Image 
                        src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753352428/paperless-logo_1_o7mppb.jpg"
                        alt="Paperless Hospital Logo"
                        width={32}
                        height={32}
                        data-ai-hint="logo hospital"
                        className="bg-white rounded-md"
                      />
                      <SheetTitle>
                        <span className="text-xl font-bold text-foreground">Paperless Hospital</span>
                      </SheetTitle>
                    </Link>
                </SheetHeader>
                <div className="flex flex-col gap-6 p-6">
                  <nav className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-lg font-medium text-muted-foreground transition-colors hover:text-foreground"
                        onClick={() => setIsMenuOpen(false)}
                        prefetch={false}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                  <Button className="mt-4 w-full">Get Your Demo</Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
    </header>
  );
}
