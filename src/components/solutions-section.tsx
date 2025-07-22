import { GlassCard } from "@/components/ui/glass-card";
import { ShieldCheck, Target } from "lucide-react";

const solutions = [
  {
    icon: <ShieldCheck className="w-10 h-10 text-primary" />,
    title: "AI Insurance Claim Document Compliance Check",
    description: "An intelligent system that analyzes insurance claim documents based on grouper tariff ICD-10 and ICD-9 codes in digital files, helping to minimize potential claim rejections and accelerate the approval process. our AI compliance by more than 300 regulations from insurance agency in Indonesia."
  },
  {
    icon: <Target className="w-10 h-10 text-primary" />,
    title: "AI for Insurance Patient Cost Control Based on Grouper Tariffs",
    description: "A tool that predicts the hospital’s potential revenue from INACBG/National Grouper Tariff codes based on CPPT data/Integrated Care Records (ICD-10 and ICD-9 codes), and integrates drug and procedure costs to provide real-time analysis per insured patient, identifying profitability and potential losses."
  }
];

export function SolutionsSection() {
  return (
    <section id="solusi" className="w-full py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
             <GlassCard key={index} className="p-6 flex flex-col items-start text-left transition-all duration-300 hover:border-secondary/50 hover:scale-105">
                <div className="p-4 bg-primary/10 rounded-full mb-5">
                   {solution.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{solution.title}</h3>
                <p className="text-muted-foreground text-sm">{solution.description}</p>
             </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
