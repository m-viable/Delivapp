import type { BlogPost } from '@/lib/blog';
import BlogCard from './BlogCard';

interface BlogListingProps {
  posts: BlogPost[];
  basePath: string;
  title?: string;
}

export default function BlogListing({ posts, basePath, title = 'Blog' }: BlogListingProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-dark-900 mb-16">
          {title}
        </h1>

        {posts.length === 0 ? (
          <p className="text-center text-dark-400 text-lg">No posts yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <BlogCard
                key={post.slug}
                slug={post.slug}
                title={post.title}
                excerpt={post.excerpt}
                heroImage={post.heroImage}
                date={post.date}
                readingTimeMinutes={post.readingTimeMinutes}
                category={post.category}
                author={post.author}
                basePath={basePath}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
