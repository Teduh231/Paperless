import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Hospital, Building2, Beaker, ClipboardCheck } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

const solutions = [
  {
    icon: <Hospital className="w-10 h-10 text-blue-600" />,
    title: "Rumah Sakit",
    description: "Solusi komprehensif untuk rumah sakit besar dengan berbagai departemen dan kebutuhan kompleks."
  },
  {
    icon: <Building2 className="w-10 h-10 text-blue-600" />,
    title: "Klinik",
    description: "Sistem yang fleksibel dan terjangkau untuk klinik pratama dan utama, baik swasta maupun pemerintah."
  },
  {
    icon: <Beaker className="w-10 h-10 text-blue-600" />,
    title: "Laboratorium",
    description: "Manajemen alur kerja laboratorium yang terintegrasi, dari pengambilan sampel hingga pelaporan hasil."
  },
  {
    icon: <ClipboardCheck className="w-10 h-10 text-blue-600" />,
    title: "Apotek",
    description: "Manajemen inventaris obat, penjualan, dan resep elektronik yang efisien untuk apotek mandiri atau jaringan."
  },
];

export function SolutionsSection() {
  return (
    <section id="solusi" className="w-full py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Solusi Untuk Semua Kebutuhan</h2>
          <p className="mt-4 text-lg text-muted-foreground">Dirancang untuk beradaptasi dengan berbagai skala fasilitas kesehatan.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((solution, index) => (
             <GlassCard key={index} className="p-6 flex flex-col items-center text-center transition-all duration-300 hover:border-secondary/50">
                <div className="p-5 bg-blue-600/10 rounded-full mb-5">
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
