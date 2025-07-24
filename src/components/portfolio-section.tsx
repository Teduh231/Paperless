
import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { GlassCard } from "@/components/ui/glass-card"
import Image from "next/image"

const portfolioItems = [
  {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753360268/por-1-300x293_akrwtw.png",
    alt: "SLaunchpad AI",
    title: "1st Winner"
  },
  {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753360268/logo-300x139_qr121m.png",
    alt: "Healththon",
    title: "Finalist"
  },
  {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753360269/por-3-300x279_ysphp7.png",
    alt: "AI Academy for Startups APAC",
    title: "One of the two Indonesian startups that are part of the Google AI Academy APAC"
  },
  {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753360268/por-4-300x175_ysi87g.png",
    alt: "Another Achievement",
    title: "Another Achievement"
  }
]

export function PortfolioSection() {
  return (
    <section className="w-full py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Portfolio</h2>
        </div>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-sm sm:max-w-xl md:max-w-2xl lg:max-w-4xl mx-auto"
        >
          <CarouselContent>
            {portfolioItems.map((item, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                    <GlassCard className="p-6 flex flex-col items-center justify-center h-full text-center">
                        <Image
                            src={item.image}
                            alt={item.alt}
                            width={200}
                            height={150}
                            className="mb-4 rounded-lg object-contain h-24 w-auto"
                        />
                        <p className="text-lg text-muted-foreground font-semibold">{item.title}</p>
                    </GlassCard>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  )
}
