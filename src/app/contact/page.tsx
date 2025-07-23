
import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { ContactFormSection } from '@/components/contact-form-section';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const offices = [
    {
        title: 'Head Office',
        address: 'Summarecon Bandung, 106 Magna Timur Street, Bandung, 40295',
        image: 'https://images.unsplash.com/photo-1554629947-334ff61d85dc?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        imageHint: 'modern office building'
    },
    {
        title: 'North America - Branch Office',
        address: '166 Geary Str STE 1500 #1368, San Francisco, CA 94108, United States',
        image: 'https://images.unsplash.com/photo-1753266504370-30154d7b8c77?q=80&w=1508&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        imageHint: 'Gits - North America Branch Office'
    },
    {
        title: 'Jakarta - Branch Office',
        address: '13 H. R. Rasuna Said Street, RT.7/RW.2, Kuningan, Setiabudi District, South Jakarta City 12950',
        image: 'https://images.unsplash.com/photo-1753266506088-6a7f6880e20f?q=80&w=1247&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        imagehint: 'Gits - Jakarta Branch Office'
    },
    {
        title: 'Bali - Branch Office',
        address: '88 Sunset Road, Seminyak, Kuta District, Badung Regency, Bali 80361',
        image: 'https://images.unsplash.com/photo-1753266839728-66e6f8312c32?q=80&w=1486&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        imagehint: 'Gits - Bali Branch Office'
    },
];

export default function ContactPage() {
    return (
        <div className="pt-32">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Left Column: Form */}
                    <AnimateOnScroll>
                        <ContactFormSection />
                    </AnimateOnScroll>

                    {/* Right Column: Address Info */}
                    <AnimateOnScroll delay="delay-200">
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
                                                    className={`object-cover z-0 blur-sm`}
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
                    </AnimateOnScroll>
                </div>
            </div>
        </div>
    );
}
