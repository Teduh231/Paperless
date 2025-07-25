import { GlassCard } from "@/components/ui/glass-card";
import Image from "next/image";

const solutions = [
  {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753360531/Gemini_Generated_Image_hjggp6hjggp6hjgg_pmoovu.png",
    alt: "AI Insurance Claim Document Compliance Check",
    "data-ai-hint": "dashboard compliance",
    title: "AI Insurance Claim Document Compliance Check",
    description: "An intelligent system that analyzes insurance claim documents based on grouper tariff ICD-10 and ICD-9 codes, helping to minimize claim rejections and accelerate the approval process."
  },
  {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753360459/Gemini_Generated_Image_ktkwzsktkwzsktkw_od1esr.png",
    alt: "AI for Insurance Patient Cost Control Based on Grouper Tariffs",
    "data-ai-hint": "patient care",
    title: "AI for Insurance Patient Cost Control Based on Grouper Tariffs",
    description: "Predicts hospital revenue from INACBG/Grouper Tariff codes and analyzes costs to identify profitability and potential losses per patient in real-time."
  },
  {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753410613/Gemini_Generated_Image_he66rihe66rihe66_q4fyaq.png",
    alt: "AI-Powered Hospital Management Dashboard",
    "data-ai-hint": "management dashboard",
    title: "AI-Powered Hospital Management Dashboard",
    description: "A comprehensive dashboard providing real-time insights into hospital operations, from patient flow to resource allocation, for data-driven decision-making."
  }
];

export function SolutionsSection() {
  return (
    <section id="solusi" className="w-full py-16 relative text-white">
      <div className="absolute inset-0">
        <Image
          src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753418344/Gemini_Generated_Image_wxz1miwxz1miwxz1_1_t104jq.png"
          alt="Solutions Background"
          layout="fill"
          objectFit="cover"
          className="z-0"
          data-ai-hint="abstract technology"
        />
        <div className="absolute inset-0 bg-black/60 z-10"></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Our Solutions</h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl font-bold text-gray-200">
              We provide AI-powered tools designed to optimize hospital management and financial performance.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
             <GlassCard key={index} className="p-6 flex flex-col items-start text-left transition-all duration-300 hover:border-secondary/50 hover:scale-105 gap-4 bg-black/30 border-white/20 text-white backdrop-blur-sm">
                <Image 
                  src={solution.image}
                  alt={solution.alt}
                  width={1280}
                  height={760}
                  className="rounded-lg w-full aspect-video object-cover"
                  data-ai-hint={solution['data-ai-hint']}
                />
                <div className="flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-white mb-2">{solution.title}</h3>
                  <p className="text-white/90 flex-grow">{solution.description}</p>
                </div>
             </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
