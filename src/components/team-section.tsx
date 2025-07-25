
import { GlassCard } from '@/components/ui/glass-card';
import Image from 'next/image';
import { Linkedin } from 'lucide-react';
import Link from 'next/link';

const teamMembers = [
  {
    name: "Tri Wahyudi",
    role: "Founder & CEO",
    image: "https://placehold.co/200x200.png",
    "data-ai-hint": "professional man",
    bio: "Visionary leader with a passion for transforming Indonesian healthcare through innovative digital solutions."
  }
]

export function TeamSection() {
  return (
    <section className="w-full py-16 text-white relative">
        <div className="absolute inset-0 z-0">
            <Image
                src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753425747/Gemini_Generated_Image_hx1ukfhx1ukfhx1u_uk2qwh.png"
                alt="Team background"
                layout="fill"
                objectFit="cover"
                data-ai-hint="team collaboration"
            />
            <div className="absolute inset-0 bg-black/60"></div>
        </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Meet the Team</h2>
          <p className="mt-4 text-lg text-gray-200">The leaders driving the paperless revolution.</p>
        </div>
        <div className="flex justify-center">
          {teamMembers.map((member, index) => (
            <GlassCard key={index} className="p-6 text-center transition-transform duration-300 hover:scale-105 max-w-sm bg-black/30 backdrop-blur-sm border-white/20">
              <Image 
                src={member.image}
                alt={member.name}
                width={120}
                height={120}
                className="rounded-full mx-auto mb-4"
                data-ai-hint={member['data-ai-hint']}
              />
              <h3 className="text-xl font-bold text-white">{member.name}</h3>
              <p className="text-secondary font-semibold mb-2">{member.role}</p>
              <p className="text-white/80 text-sm mb-4">{member.bio}</p>
              <Link href="#" className="text-white/80 transition hover:text-white">
                <Linkedin size={20} className="mx-auto" />
              </Link>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
