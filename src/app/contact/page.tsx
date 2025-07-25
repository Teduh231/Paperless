

import { ContactFormSection } from '@/components/contact-form-section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GlassCard } from '@/components/ui/glass-card';
import Image from 'next/image';

const offices = [
    {
        title: 'Head Office',
        address: 'Summarecon Bandung, 106 Magna Timur Street, Bandung, 40295',
        image: 'https://res.cloudinary.com/dxxtngqrt/image/upload/v1753351881/main_office_gits_sm9f7v.png',
        'data-ai-hint': 'office building'
    },
    {
        title: 'North America - Branch Office',
        address: '166 Geary Str STE 1500 #1368, San Francisco, CA 94108, United States',
        image: 'https://res.cloudinary.com/dxxtngqrt/image/upload/v1753351945/Gits-american-branch_vndivl.png',
        'data-ai-hint': 'san francisco'
    },
    {
        title: 'Jakarta - Branch Office',
        address: '13 H. R. Rasuna Said Street, RT.7/RW.2, Kuningan, Setiabudi District, South Jakarta City 12950',
        image: 'https://res.cloudinary.com/dxxtngqrt/image/upload/v1753351942/Gits-jakarta_branch_h2nozd.jpg',
        'data-ai-hint': 'jakarta skyline'
    },
    {
        title: 'Bali - Branch Office',
        address: '88 Sunset Road, Seminyak, Kuta District, Badung Regency, Bali 80361',
        image: 'https://res.cloudinary.com/dxxtngqrt/image/upload/v1753351944/Gits-bali_branch_roach3.jpg',
        'data-ai-hint': 'bali beach'
    },
];

export default function ContactPage() {
    return (
        <section className="relative w-full py-16 pt-32 bg-background text-foreground overflow-hidden">
             <div className="absolute inset-0 z-0">
                <svg
                className="absolute inset-0 h-full w-full"
                xmlns="http://www.w3.org/2000/svg"
                >
                <defs>
                    <pattern
                    id="pattern-contact"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                    >
                    <circle cx="20" cy="20" r="1" className="fill-muted" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#pattern-contact)" />
                </svg>
            </div>
            <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Left Column: Form */}
                    <ContactFormSection />

                    {/* Right Column: Address Info */}
                    <div className="space-y-8">
                        <div>
                            <span className="text-sm font-bold text-primary tracking-widest">CONTACT US</span>
                            <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-2">
                                Have an Idea or a Project in Mind? <span className="text-secondary">Let's Bring It to Life!</span>
                            </h1>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {offices.map((office, index) => {
                                return (
                                    <GlassCard key={index} className="overflow-hidden">
                                        <CardHeader className='p-0'>
                                             <Image
                                                src={office.image}
                                                alt={office.title}
                                                width={400}
                                                height={200}
                                                className="w-full h-32 object-cover"
                                                data-ai-hint={office['data-ai-hint']}
                                            />
                                        </CardHeader>
                                        <CardContent className="p-4">
                                            <CardTitle className="text-lg mb-2 text-foreground">{office.title}</CardTitle>
                                            <p className="text-sm text-muted-foreground">{office.address}</p>
                                        </CardContent>
                                    </GlassCard>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
