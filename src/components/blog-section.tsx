import Image from 'next/image';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { blogPosts, slugify } from '@/lib/blog-data';

export function BlogSection() {
  return (
    <section className="w-full py-16 pt-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">Our Blog</h1>
          <p className="mt-4 text-lg text-muted-foreground">Insights and news from the front lines of healthcare innovation.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <GlassCard key={index} className="flex flex-col overflow-hidden transition-transform duration-300 hover:scale-105">
              <Link href={`/blog/${slugify(post.title)}`} className="block">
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
                    <Link href={`/blog/${slugify(post.title)}`} className="hover:text-primary transition-colors">{post.title}</Link>
                </h3>
                <p className="text-muted-foreground text-sm mb-4 flex-grow">{post.excerpt}</p>
                <div className="text-sm text-muted-foreground mt-auto mb-4">
                  <span>By {post.author}</span> &middot; <span>{post.date}</span>
                </div>
                <Button asChild variant="link" className="p-0 justify-start h-auto">
                  <Link href={`/blog/${slugify(post.title)}`}>Read More &rarr;</Link>
                </Button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
