import { GlassCard } from '@/components/ui/glass-card';
import Image from 'next/image';

const clients = [
  { count: 2, type: 'Type A Hospitals' },
  { count: 3, type: 'Type B Hospitals' },
  { count: 9, 'type': 'Type C Hospitals' },
]

export function ClientsSection() {
  return (
    <section id="klien" className="w-full py-16 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Clients</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {clients.map((client, index) => (
            <GlassCard key={index} className="p-8 transition-transform duration-300 hover:scale-105">
              <div className="flex justify-center mb-4">
                <Image
                  src="https://placehold.co/100x100.png"
                  alt="Hospital Building"
                  width={80}
                  height={80}
                  className="rounded-lg"
                  data-ai-hint="hospital building"
                />
              </div>
              <p className="text-4xl font-bold text-foreground">{client.count}</p>
              <p className="text-lg text-muted-foreground">{client.type}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
