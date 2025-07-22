import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function CtaSection() {
  return (
    <section id="kontak" className="w-full py-16 pb-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="relative bg-gradient-to-r from-blue-700 to-blue-500 border-0 p-12 rounded-2xl shadow-2xl overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="jumbo absolute -inset-[10px]"></div>
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between text-center lg:text-left gap-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Siap Mentransformasi Rumah Sakit Anda?</h2>
              <p className="mt-4 text-lg text-white/80 max-w-2xl">
                Jadwalkan demo gratis bersama tim kami untuk melihat bagaimana Liquid Paperless dapat membantu operasional fasilitas kesehatan Anda.
              </p>
            </div>
            <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-white/90 shrink-0">
              Hubungi Kami
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
