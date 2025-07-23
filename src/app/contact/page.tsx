import { ContactFormSection } from '@/components/contact-form-section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const offices = [
    {
      title: 'Head Office',
      address: 'Summarecon Bandung, 106 Magna Timur Street, Bandung, 40295',
      image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxib2R5JTIwbGVhc2luZ3xlbnwwfHx8fDE3NTM0Mjg3MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      imageHint: 'office building'
    },
    {
      title: 'North America - Branch Office',
      address: '166 Geary Str STE 1500 #1368, San Francisco, CA 94108, United States',
    },
    {
      title: 'Jakarta - Branch Office',
      address: '13 H. R. Rasuna Said Street, RT.7/RW.2, Kuningan, Setiabudi District, South Jakarta City 12950',
    },
    {
      title: 'Bali - Branch Office',
      address: '88 Sunset Road, Seminyak, Kuta District, Badung Regency, Bali 80361',
    },
  ];

export default function ContactPage() {
  return (
    <div className="pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                
                {/* Left Column: Form */}
                <ContactFormSection />

                {/* Right Column: Address Info */}
                <div className="space-y-8">
                    <div>
                        <span className="text-sm font-bold text-primary tracking-widest">CONTACT US</span>
                        <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-2">
                            Have an Idea or a Project in Mind? <span className="text-primary">Let's Bring It to Life!</span>
                        </h1>
                    </div>
                    <div className="space-y-4">
                        {offices.map((office, index) => (
                            <Card key={index} className="overflow-hidden">
                                <CardContent className="p-6">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <CardTitle className="text-xl mb-2">{office.title}</CardTitle>
                                            <p className="text-muted-foreground">{office.address}</p>
                                        </div>
                                        {office.image && (
                                            <Image 
                                                src={office.image}
                                                alt={office.title}
                                                width={150}
                                                height={75}
                                                className="rounded-md object-cover hidden sm:block"
                                                data-ai-hint={office.imageHint}

                                            />
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
