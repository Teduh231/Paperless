import { GlassCard } from "@/components/ui/glass-card";
import Image from "next/image";

const solutions = [
  {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753360531/Gemini_Generated_Image_hjggp6hjggp6hjgg_pmoovu.png",
    alt: "AI Insurance Claim Document Compliance Check",
    "data-ai-hint": "dashboard compliance",
    title: "AI Insurance Claim Document Compliance Check",
    description: "An intelligent system that analyzes insurance claim documents based on grouper tariff ICD-10 and ICD-9 codes in digital files, helping to minimize potential claim rejections and accelerate the approval process. our AI compliance by more than 300 regulations from insurance agency in Indonesia."
  },
  {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753360459/Gemini_Generated_Image_ktkwzsktkwzsktkw_od1esr.png",
    alt: "AI for Insurance Patient Cost Control Based on Grouper Tariffs",
    "data-ai-hint": "patient care",
    title: "AI for Insurance Patient Cost Control Based on Grouper Tariffs",
    description: "A tool that predicts the hospital’s potential revenue from INACBG/National Grouper Tariff codes based on CPPT data/Integrated Care Records (ICD-10 and ICD-9 codes), and integrates drug and procedure costs to provide real-time analysis per insured patient, identifying profitability and potential losses."
  },
  {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753410613/Gemini_Generated_Image_he66rihe66rihe66_q4fyaq.png",
    alt: "AI-Powered Hospital Management Dashboard",
    "data-ai-hint": "management dashboard",
    title: "AI-Powered Hospital Management Dashboard",
    description: "A comprehensive dashboard that provides real-time insights into hospital operations, from patient flow to resource allocation, enabling data-driven decision-making for administrators."
  }
];

export function SolutionsSection() {
  return (
    <section id="solusi" className="w-full py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
             <GlassCard key={index} className="p-6 flex flex-col items-start text-left transition-all duration-300 hover:border-secondary/50 hover:scale-105 gap-8">
                <div>
                  <Image 
                    src={solution.image}
                    alt={solution.alt}
                    width={1280}
                    height={760}
                    className="rounded-lg"
                    data-ai-hint={solution['data-ai-hint']}
                  />
                </div>
                <div>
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
