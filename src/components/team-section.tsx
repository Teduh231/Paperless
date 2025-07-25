import { Card } from '@/components/ui/card';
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
    <section className="w-full py-16 bg-background relative overflow-hidden">
        <div className="absolute inset-0 z-0">
            <svg
            className="absolute inset-0 h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
            >
            <defs>
                <pattern
                id="pattern"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
                >
                <circle cx="20" cy="20" r="1" className="fill-muted" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#pattern)" />
            </svg>
        </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Meet the Team</h2>
          <p className="mt-4 text-lg text-muted-foreground">The leaders driving the paperless revolution.</p>
        </div>
        <div className="flex justify-center">
          {teamMembers.map((member, index) => (
            <Card key={index} className="p-6 text-center transition-transform duration-300 hover:scale-105 max-w-sm">
              <Image 
                src={member.image}
                alt={member.name}
                width={120}
                height={120}
                className="rounded-full mx-auto mb-4"
                data-ai-hint={member['data-ai-hint']}
              />
              <h3 className="text-xl font-bold text-foreground">{member.name}</h3>
              <p className="text-secondary font-semibold mb-2">{member.role}</p>
              <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
              <Link href="#" className="text-muted-foreground transition hover:text-primary">
                <Linkedin size={20} className="mx-auto" />
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
