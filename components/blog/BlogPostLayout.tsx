import Link from 'next/link';
import type { BlogPost } from '@/lib/blog';
import BlogContent from './BlogContent';

interface BlogPostLayoutProps {
  post: BlogPost;
  backHref: string;
  backLabel?: string;
}

export default function BlogPostLayout({
  post,
  backHref,
  backLabel = 'Back to Blog',
}: BlogPostLayoutProps) {
  const formattedDate = post.date
    ? new Date(post.date).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  return (
    <article className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          href={backHref}
          className="inline-flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 mb-8"
        >
          <svg className="w-4 h-4 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {backLabel}
        </Link>

        {/* Author & date bar */}
        <div className="flex items-center gap-3 mb-6">
          {post.authorAvatar && (
            <img
              src={post.authorAvatar}
              alt={post.author}
              className="w-10 h-10 rounded-full object-cover"
            />
          )}
          <div className="text-sm text-dark-500">
            <span className="font-medium text-dark-700">{post.author}</span>
            {formattedDate && (
              <>
                <span className="mx-2">&middot;</span>
                <span>{formattedDate}</span>
              </>
            )}
            <span className="mx-2">&middot;</span>
            <span>{post.readingTimeMinutes} min read</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-900 mb-8 leading-tight">
          {post.title}
        </h1>

        {/* Hero image */}
        {post.heroImage && (
          <div className="rounded-2xl overflow-hidden mb-10">
            <img
              src={post.heroImage}
              alt={post.title}
              className="w-full h-auto"
            />
          </div>
        )}

        {/* Content */}
        {post.content && <BlogContent content={post.content} />}

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-cream-200">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium text-dark-500 bg-cream-100 px-3 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
