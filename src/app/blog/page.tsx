import { AnimateOnScroll } from '@/components/AnimateOnScroll';
import { BlogSection } from '@/components/blog-section';

export default function BlogPage() {
  return (
    <div className="pt-32 space-y-16">
      <AnimateOnScroll>
        <BlogSection />
      </AnimateOnScroll>
    </div>
  );
}
