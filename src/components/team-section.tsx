import { GlassCard } from '@/components/ui/glass-card';
import Image from 'next/image';
import { Linkedin } from 'lucide-react';
import Link from 'next/link';

const teamMembers = [
  {
    name: "Dr. Evelyn Reed",
    role: "Co-Founder & CEO",
    image: "https://placehold.co/200x200.png",
    "data-ai-hint": "professional woman",
    bio: "A former chief medical officer with 20 years of experience, Evelyn provides the clinical vision for our products."
  },
  {
    name: "Tri Wahyudi",
    role: "Founder & CEO",
    image: "https://placehold.co/200x200.png",
    "data-ai-hint": "professional man",
    bio: "Visionary leader with a passion for transforming Indonesian healthcare through innovative digital solutions."
  },
  {
    name: "Isabella Rossi",
    role: "Head of Product",
    image: "https://placehold.co/200x200.png",
    "data-ai-hint": "smiling woman",
    bio: "With a background in UX and hospital administration, Isabella ensures our solutions are user-friendly and effective."
  }
]

export function TeamSection() {
  return (
    <section className="w-full py-16 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Meet the Team</h2>
          <p className="mt-4 text-lg text-muted-foreground">The leaders driving the paperless revolution.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <GlassCard key={index} className="p-6 text-center transition-transform duration-300 hover:scale-105">
              <Image 
                src={member.image}
                alt={member.name}
                width={120}
                height={120}
                className="rounded-full mx-auto mb-4"
                data-ai-hint={member['data-ai-hint']}
              />
              <h3 className="text-xl font-bold text-foreground">{member.name}</h3>
              <p className="text-primary font-semibold mb-2">{member.role}</p>
              <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
              <Link href="#" className="text-muted-foreground transition hover:text-primary">
                <Linkedin size={20} className="mx-auto" />
              </Link>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
