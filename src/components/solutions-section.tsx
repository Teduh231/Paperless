import { GlassCard } from "@/components/ui/glass-card";
import Image from "next/image";

const solutions = [
  {
    image: "https://images.unsplash.com/photo-1666597107756-ef489e9f1f09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsfGVufDB8fHx8MTc1MzIzOTgzNnww&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "AI Insurance Claim Document Compliance Check",
    "data-ai-hint": "dashboard compliance",
    title: "AI Insurance Claim Document Compliance Check",
    description: "An intelligent system that analyzes insurance claim documents based on grouper tariff ICD-10 and ICD-9 codes in digital files, helping to minimize potential claim rejections and accelerate the approval process. our AI compliance by more than 300 regulations from insurance agency in Indonesia."
  },
  {
    image: "https://images.unsplash.com/photo-1586324304780-c9a5031a3599?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxwYXRpZW50fGVufDB8fHx8MTc1MzIzOTkxMnww&ixlib=rb-4.1.0&q=80&w=1080",
    alt: "AI for Insurance Patient Cost Control Based on Grouper Tariffs",
    "data-ai-hint": "patient care",
    title: "AI for Insurance Patient Cost Control Based on Grouper Tariffs",
    description: "A tool that predicts the hospital’s potential revenue from INACBG/National Grouper Tariff codes based on CPPT data/Integrated Care Records (ICD-10 and ICD-9 codes), and integrates drug and procedure costs to provide real-time analysis per insured patient, identifying profitability and potential losses."
  }
];

export function SolutionsSection() {
  return (
    <section id="solusi" className="w-full py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
          {solutions.map((solution, index) => (
             <GlassCard key={index} className="p-6 flex flex-col md:flex-row items-start text-left transition-all duration-300 hover:border-secondary/50 hover:scale-105 gap-8">
                <div className="md:w-1/2">
                  <Image 
                    src={solution.image}
                    alt={solution.alt}
                    width={600}
                    height={400}
                    className="rounded-lg"
                    data-ai-hint={solution['data-ai-hint']}
                  />
                </div>
                <div className="md:w-1/2">
                  <h3 className="text-2xl font-bold text-foreground mb-4">{solution.title}</h3>
                  <p className="text-muted-foreground">{solution.description}</p>
                </div>
             </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
