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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <GlassCard className="p-6 bg-background/70">
                    <div className="flex items-center gap-4">
                        <MapPin className="w-10 h-10 text-primary" />
                        <div>
                            <h3 className="text-xl font-semibold text-foreground text-left">Lokasi</h3>
                            <p className="text-muted-foreground text-left">Paramount Petals, Curug</p>
                        </div>
                    </div>
                </GlassCard>
                <GlassCard className="p-6 bg-background/70">
                    <div className="flex items-center gap-4">
                        <Phone className="w-10 h-10 text-primary" />
                        <div>
                            <h3 className="text-xl font-semibold text-foreground text-left">Phone</h3>
                            <p className="text-muted-foreground text-left">+6285296113088 (Wa Only)</p>
                        </div>
                    </div>
                </GlassCard>
                <GlassCard className="p-6 bg-background/70">
                     <div className="flex items-center gap-4">
                        <Mail className="w-10 h-10 text-primary" />
                        <div>
                            <h3 className="text-xl font-semibold text-foreground text-left">Email</h3>
                            <p className="text-muted-foreground text-left">contact@paperlesshospital.id</p>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </div>
      </section>
      <ContactFormSection />
    </div>
  );
}
