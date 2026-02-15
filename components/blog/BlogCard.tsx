import Link from 'next/link';
import Image from 'next/image';

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  heroImage: string;
  date: string;
  readingTimeMinutes: number;
  category: string;
  author: string;
  basePath: string;
}

const categoryLabels: Record<string, string> = {
  'case-study': 'Case Study',
  integration: 'Integration',
  'product-updates': 'Product Updates',
  insights: 'Insights',
};

export default function BlogCard({
  slug,
  title,
  excerpt,
  heroImage,
  date,
  readingTimeMinutes,
  category,
  author,
  basePath,
}: BlogCardProps) {
  const formattedDate = date
    ? new Date(date).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : '';

  return (
    <Link
      href={`${basePath}/${slug}`}
      className="group block rounded-2xl bg-cream-50 border border-cream-200 overflow-hidden hover:shadow-lg transition-shadow"
    >
      {heroImage && (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={heroImage}
            alt={title || 'Blog post image'}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
      <div className="p-6">
        {category && (
          <span className="inline-block text-xs font-semibold text-primary-600 bg-primary-50 px-2.5 py-1 rounded-full mb-3">
            {categoryLabels[category] || category}
          </span>
        )}
        <h3 className="text-lg font-bold text-dark-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
          {title}
        </h3>
        {excerpt && (
          <p className="text-dark-500 text-sm mb-4 line-clamp-3">{excerpt}</p>
        )}
        <div className="flex items-center gap-2 text-xs text-dark-400">
          <span>{author}</span>
          {formattedDate && (
            <>
              <span>&middot;</span>
              <span>{formattedDate}</span>
            </>
          )}
          <span>&middot;</span>
          <span>{readingTimeMinutes} min read</span>
        </div>
      </div>
    </Link>
  );
}
