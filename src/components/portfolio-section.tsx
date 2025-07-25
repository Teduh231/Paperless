
import * as React from "react"
import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const portfolioItems = [
  {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753360268/por-1-300x293_akrwtw.png",
    alt: "SLaunchpad AI",
  },
  {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753360268/logo-300x139_qr121m.png",
    alt: "Healththon",
  },
  {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753360268/por-4-300x175_ysi87g.png",
    alt: "AI Academy for Startups APAC",
  },
  {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753360269/por-3-300x279_ysphp7.png",
    alt: "Another Achievement",
  },
   {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753360268/logo-300x139_qr121m.png",
    alt: "Healththon",
  },
  {
    image: "https://res.cloudinary.com/dxxtngqrt/image/upload/v1753360268/por-4-300x175_ysi87g.png",
    alt: "AI Academy for Startups APAC",
  }
]

export function PortfolioSection() {
  return (
    <section className="w-full py-8 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
            <h3 className="text-lg text-muted-foreground font-semibold">Some of the startups we've helped</h3>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl mx-auto"
        >
          <CarouselContent className="-ml-2">
            {portfolioItems.map((item, index) => (
                <CarouselItem key={index} className="pl-2 basis-1/2 md:basis-1/3 lg:basis-1/5">
                    <div className="p-1 flex justify-center items-center h-full">
                        <Image
                          src={item.image}
                          alt={item.alt}
                          width={150}
                          height={75}
                          className="object-contain h-16 w-auto opacity-60 hover:opacity-100 transition-opacity"
                        />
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
