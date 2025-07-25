
import Image from 'next/image';
import { Hospital } from 'lucide-react';

const clients = [
  { count: 2, type: 'Type A Hospitals' },
  { count: 3, type: 'Type B Hospitals' },
  { count: 9, 'type': 'Type C Hospitals' },
]

export function ClientsSection() {
  return (
    <section id="klien" className="relative w-full text-white h-[320px] flex items-center">
        <div className="absolute inset-0">
            <Image
            src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753352109/Ai-generated_Hospital_thprml.jpg"
            alt="Hospital building background"
            layout="fill"
            objectFit="cover"
            className="z-0"
            data-ai-hint="hospital building"
            />
            <div className="absolute inset-0 bg-black/60 z-10"></div>
        </div>
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Our Clients</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center px-16">
          {clients.map((client, index) => (
            <div key={index} className="p-2 transition-transform duration-300 hover:scale-105 bg-black/40 backdrop-blur-sm rounded-2xl shadow-lg border border-white/10 flex flex-col items-center justify-center gap-4">
              <Hospital className="w-12 h-12 text-white/90" />
              <div>
                <p className="text-4xl font-bold text-white">{client.count}</p>
                <p className="text-lg text-gray-200">{client.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
