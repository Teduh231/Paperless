import { getBlogPostBySlug } from '@/lib/blog-data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CommentSection } from '@/components/comment-section';
import { GlassCard } from '@/components/ui/glass-card';

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="pt-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <article>
          <header className="mb-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">{post.title}</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              By {post.author} on {new Date(post.date).toLocaleDateString()}
            </p>
          </header>

          <GlassCard className="p-4 mb-12">
            <Image
              src={post.image}
              alt={post.title}
              width={1200}
              height={600}
              className="w-full h-auto max-h-[500px] object-cover rounded-lg"
              data-ai-hint={post['data-ai-hint']}
            />
          </GlassCard>
          
          <div className="prose prose-lg max-w-none mx-auto text-foreground">
            {post.content}
          </div>

        </article>

        <CommentSection />
      </div>
    </div>
  );
}