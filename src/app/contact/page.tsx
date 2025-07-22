import { ContactFormSection } from '@/components/contact-form-section';
import { GlassCard } from '@/components/ui/glass-card';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-32 space-y-16">
      <section className="w-full">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground">Get in Touch</h1>
                <p className="mt-4 text-lg text-muted-foreground">We'd love to hear from you. Reach out to us for any inquiries.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <GlassCard className="p-8">
                    <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-foreground">Address</h3>
                    <p className="text-muted-foreground mt-2">Jalan Ngasem III, No.8 , Pudak Payung, Banyumanik, Kota Semarang</p>
                </GlassCard>
                <GlassCard className="p-8">
                    <Phone className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-foreground">Phone</h3>
                    <p className="text-muted-foreground mt-2">+6285296113088 (Wa Only)</p>
                </GlassCard>
                <GlassCard className="p-8">
                    <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-foreground">Email</h3>
                    <p className="text-muted-foreground mt-2">contact@paperlesshospital.id</p>
                </GlassCard>
            </div>
        </div>
      </section>
      <ContactFormSection />
    </div>
  );
}
