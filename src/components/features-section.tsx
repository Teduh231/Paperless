import { GlassCard } from "@/components/ui/glass-card";
import Image from 'next/image';
import { Button } from "@/components/ui/button";

export function FeaturesSection() {
  return (
    <section id="fitur" className="w-full py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Enhance Hospital Efficiency by Streamlining Clinical Workflows</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Save valuable time for clinicians and reduce administrative workloads with PaperlessHospital, designed for both hospitals and clinics. PaperlessHospital integrates AI Scribe technology to seamlessly capture and summarize patient visits, alongside Medical Dictation for precise voice-to-text documentation, and Medical Search for quick, efficient data retrieval. With easy installation and full compatibility across all EHR systems, PaperlessHospital enhances the efficiency of your medical practice. Start optimizing clinical documentation in your hospital or clinic with PaperlessHospital today.
            </p>
            <div className="mt-8">
                <Button>Schedule a Meeting</Button>
            </div>
          </div>
          <GlassCard className="p-4">
            <Image 
              src="https://images.unsplash.com/photo-1634834300387-8015d9fb7550?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyMHx8ZnV0dXJpc3RpY3xlbnwwfHx8fDE3NTMxNzUxMzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Clinical Workflow"
              width={600}
              height={400}
              className="rounded-lg"
              data-ai-hint="medical doctor"
            />
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
