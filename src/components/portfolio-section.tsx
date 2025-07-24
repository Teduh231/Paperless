
import * as React from "react"
import Image from "next/image"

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
            <h3 className="text-lg text-muted-foreground font-semibold">Beberapa startup yang pernah kami bantu</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
            {portfolioItems.map((item, index) => (
                <div key={index} className="flex justify-center">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      width={150}
                      height={75}
                      className="object-contain h-16 w-auto opacity-60 hover:opacity-100 transition-opacity"
                    />
                </div>
            ))}
        </div>
      </div>
    </section>
  )
}
