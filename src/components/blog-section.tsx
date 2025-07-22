import Image from 'next/image';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const blogPosts = [
  {
    title: "The Future of AI in Healthcare",
    excerpt: "Discover how artificial intelligence is set to revolutionize patient care, diagnostics, and hospital management.",
    image: "https://placehold.co/600x400.png",
    "data-ai-hint": "AI healthcare",
    author: "Dr. Evelyn Reed",
    date: "2024-07-20",
    href: "#"
  },
  {
    title: "Streamlining Clinical Workflows with Tech",
    excerpt: "Learn how modern technology can reduce administrative burdens and allow clinicians to focus on what matters most: patients.",
    image: "https://placehold.co/600x400.png",
    "data-ai-hint": "clinic workflow",
    author: "Marcus Chen",
    date: "2024-07-15",
    href: "#"
  },
  {
    title: "The Importance of User-Centric Design in MedTech",
    excerpt: "An exploration of why intuitive design is crucial for the adoption and success of new medical technologies.",
    image: "https://placehold.co/600x400.png",
    "data-ai-hint": "medical technology",
    author: "Isabella Rossi",
    date: "2024-07-10",
    href: "#"
  },
    {
    title: "Cybersecurity in the Age of Digital Health Records",
    excerpt: "Protecting patient data is more critical than ever. We dive into the best practices for securing hospital information systems.",
    image: "https://placehold.co/600x400.png",
    "data-ai-hint": "cybersecurity data",
    author: "Dr. Evelyn Reed",
    date: "2024-07-05",
    href: "#"
  },
  {
    title: "Paperless vs. Less Paper: A Realistic Approach",
    excerpt: "Going completely paperless can be a daunting goal. We discuss a pragmatic approach to reducing paper in your healthcare facility.",
    image: "https://placehold.co/600x400.png",
    "data-ai-hint": "paper documents",
    author: "Marcus Chen",
    date: "2024-06-28",
    href: "#"
  },
  {
    title: "The ROI of a Modern Hospital Information System",
    excerpt: "Investing in a new HIS is a big decision. We break down the tangible and intangible returns you can expect.",
    image: "https://placehold.co/600x400.png",
    "data-ai-hint": "money investment",
    author: "Isabella Rossi",
    date: "2024-06-22",
    href: "#"
  }
];

export function BlogSection() {
  return (
    <section className="w-full py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">Our Blog</h1>
          <p className="mt-4 text-lg text-muted-foreground">Insights and news from the front lines of healthcare innovation.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <GlassCard key={index} className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105">
              <Link href={post.href} className="block">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover"
                  data-ai-hint={post['data-ai-hint']}
                />
              </Link>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-foreground mb-2">
                    <Link href={post.href} className="hover:text-primary transition-colors">{post.title}</Link>
                </h3>
                <p className="text-muted-foreground text-sm mb-4 flex-grow">{post.excerpt}</p>
                <div className="text-sm text-muted-foreground mt-auto mb-4">
                  <span>By {post.author}</span> &middot; <span>{post.date}</span>
                </div>
                <Button asChild variant="link" className="p-0 justify-start h-auto">
                  <Link href={post.href}>Read More &rarr;</Link>
                </Button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
