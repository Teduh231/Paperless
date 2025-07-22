import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

export function HeroSection() {
  return (
    <section className="relative w-full pt-32 pb-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="jumbo absolute -inset-[10px]"></div>
      </div>
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Badge variant="secondary" className="mb-4">
          Solusi Manajemen Rumah Sakit #1
        </Badge>
        <h1 className="text-4xl md:text-6xl font-extrabold text-foreground leading-tight tracking-tighter">
          Rumah Sakit Go Digital, <br />
          <span className="text-blue-600">Paperless</span>, dan Terintegrasi
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
          Tingkatkan efisiensi, kurangi biaya operasional, dan berikan pelayanan terbaik kepada pasien dengan sistem informasi manajemen rumah sakit yang modern.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg">Lihat Penawaran</Button>
          <Button size="lg" variant="outline">
            Jadwalkan Demo
          </Button>
        </div>
      </div>
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 mt-16">
         <Card className="p-4 bg-background/50 backdrop-blur-lg">
           <Image
            src="https://placehold.co/1200x600.png"
            alt="Dashboard mockup"
            width={1200}
            height={600}
            className="rounded-lg shadow-2xl"
            data-ai-hint="dashboard screen"
          />
        </Card>
      </div>
    </section>
  );
}
