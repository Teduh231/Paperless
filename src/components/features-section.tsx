import { GlassCard } from "@/components/ui/glass-card";
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { FileText, Code, CheckCircle, BarChart2 } from "lucide-react";

const benefits = [
  {
    icon: FileText,
    title: "Simplifies Patient Medical Documentation",
    description: "The AI medical scribe streamlines the process of filling out patient medical records, ensuring accurate and efficient documentation."
  },
  {
    icon: Code,
    title: "Accelerates Automatic ICD-10 and ICD-9 Coding",
    description: "It assists in speeding up the coding process by automatically generating accurate ICD-10 and ICD-9 codes based on patient data, reducing manual effort."
  },
  {
    icon: CheckCircle,
    title: "Speeds Up the Claims Process",
    description: "By automatically filling in the required data, the AI helps expedite the insurance claims process, reducing delays and errors."
  },
  {
    icon: BarChart2,
    title: "Provides Real-Time Financial Dashboard Analysis",
    description: "Offers a real-time financial analysis dashboard that allows healthcare providers to evaluate insurance revenue potential, enhancing decision-making for hospital operations."
  }
];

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
            <div className="mt-8 space-y-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
                <Button className="glass-button">Schedule a Meeting</Button>
            </div>
          </div>
          <GlassCard className="p-4">
            <Image 
              src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753360678/Gemini_Generated_Image_4bpm3h4bpm3h4bpm_lnqfpo.png"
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
