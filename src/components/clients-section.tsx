import Image from 'next/image';
import { Card } from '@/components/ui/card';

const clientLogos = [
  { src: "https://placehold.co/150x60.png", alt: "Client 1", hint: "health logo" },
  { src: "https://placehold.co/150x60.png", alt: "Client 2", hint: "tech logo" },
  { src: "https://placehold.co/150x60.png", alt: "Client 3", hint: "hospital logo" },
  { src: "https://placehold.co/150x60.png", alt: "Client 4", hint: "clinic logo" },
  { src: "https://placehold.co/150x60.png", alt: "Client 5", hint: "medical logo" },
  { src: "https://placehold.co/150x60.png", alt: "Client 6", hint: "pharma logo" },
];

export function ClientsSection() {
  return (
    <section id="klien" className="w-full py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Dipercaya oleh Puluhan Instansi Kesehatan</h2>
          <p className="mt-4 text-lg text-muted-foreground">Kami bangga dapat bekerja sama dengan para pemimpin di industri kesehatan.</p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-8">
          {clientLogos.map((logo, index) => (
            <Card key={index} className="p-6 bg-card/10 border-border/10 backdrop-blur-sm flex justify-center items-center h-28 w-48 transition-all duration-300 hover:bg-card/20">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={150}
                height={60}
                className="brightness-0 invert opacity-70"
                data-ai-hint={logo.hint}
              />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
