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
        <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Enhance Hospital Efficiency by Streamlining Clinical Workflows</h2>
            <p className="mt-4 text-lg text-muted-foreground">
            PaperlessHospital saves clinicians time by reducing administrative tasks. Our platform uses AI Scribe, Medical Dictation, and Medical Search to streamline documentation and data retrieval. It's easy to install and compatible with all EHR systems, enhancing efficiency for your hospital or clinic.
            </p>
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
                <GlassCard key={index} className="p-6 flex flex-col items-start text-left">
                    <div className="flex-shrink-0 bg-primary/20 p-3 rounded-lg mb-4">
                        <benefit.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </GlassCard>
            ))}
        </div>

        <div className="mt-16 text-center">
            <Button size="lg" className="glass-button">Schedule a Meeting</Button>
        </div>
      </div>
    </section>
  );
}
