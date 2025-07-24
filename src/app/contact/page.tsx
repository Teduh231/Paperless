
import { ContactFormSection } from '@/components/contact-form-section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const offices = [
    {
        title: 'Head Office',
        address: 'Summarecon Bandung, 106 Magna Timur Street, Bandung, 40295',
        image: 'https://res.cloudinary.com/dxxtngqrt/image/upload/v1753351881/main_office_gits_sm9f7v.png',
        imageHint: 'modern office building'
    },
    {
        title: 'North America - Branch Office',
        address: '166 Geary Str STE 1500 #1368, San Francisco, CA 94108, United States',
        image: 'https://res.cloudinary.com/dxxtngqrt/image/upload/v1753351945/Gits-american-branch_vndivl.png',
        imageHint: 'Gits - North America Branch Office'
    },
    {
        title: 'Jakarta - Branch Office',
        address: '13 H. R. Rasuna Said Street, RT.7/RW.2, Kuningan, Setiabudi District, South Jakarta City 12950',
        image: 'https://res.cloudinary.com/dxxtngqrt/image/upload/v1753351942/Gits-jakarta_branch_h2nozd.jpg',
        imagehint: 'Gits - Jakarta Branch Office'
    },
    {
        title: 'Bali - Branch Office',
        address: '88 Sunset Road, Seminyak, Kuta District, Badung Regency, Bali 80361',
        image: 'https://res.cloudinary.com/dxxtngqrt/image/upload/v1753351944/Gits-bali_branch_roach3.jpg',
        imagehint: 'Gits - Bali Branch Office'
    },
];

export default function ContactPage() {
    return (
        <div className="pt-32 container">
            <div className="px-4 sm:px-6 lg:px-8">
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
                            {offices.map((office, index) => {
                                if (office.image) {
                                    return (
                                        <Card key={index} className="overflow-hidden relative text-white">
                                            <Image
                                                src={office.image}
                                                alt={office.title}
                                                fill
                                                className="object-cover z-0"
                                                data-ai-hint={office.imageHint}
                                            />
                                            <div className="absolute inset-0 bg-black/50 z-10"></div>
                                            <CardContent className="p-6 relative z-20">
                                                <CardTitle className="text-xl mb-2">{office.title}</CardTitle>
                                                <p className="text-white/90">{office.address}</p>
                                            </CardContent>
                                        </Card>
                                    )
                                }
                                return (
                                    <Card key={index} className="overflow-hidden">
                                        <CardContent className="p-6">
                                            <CardTitle className="text-xl mb-2">{office.title}</CardTitle>
                                            <p className="text-muted-foreground">{office.address}</p>
                                        </CardContent>
                                    </Card>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
