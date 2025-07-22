import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, Code, Clock, BarChart } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

const benefits = [
  {
    icon: <FileText className="w-8 h-8 text-primary" />,
    title: "Simplifies Patient Medical Documentation",
    description: "The AI medical scribe streamlines the process of filling out patient medical records, ensuring accurate and efficient documentation."
  },
  {
    icon: <Code className="w-8 h-8 text-primary" />,
    title: "Accelerates Automatic ICD-10 and ICD-9 Coding",
    description: "It assists in speeding up the coding process by automatically generating accurate ICD-10 and ICD-9 codes based on patient data, reducing manual effort."
  },
  {
    icon: <Clock className="w-8 h-8 text-primary" />,
    title: "Speeds Up the Claims Process",
    description: "By automatically filling in the required data, the AI helps expedite the insurance claims process, reducing delays and errors."
  },
  {
    icon: <BarChart className="w-8 h-8 text-primary" />,
    title: "Provides Real-Time Financial Dashboard Analysis",
    description: "Offers a real-time financial analysis dashboard that allows healthcare providers to evaluate insurance revenue potential, enhancing decision-making for hospital operations."
  },
]

export function BenefitsSection() {
  return (
    <section id="benefits" className="w-full py-16 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Benefits of the AI Medical Scribe</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <GlassCard key={index} className="text-left p-6 transition-all duration-300 hover:-translate-y-2 hover:scale-105 overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
