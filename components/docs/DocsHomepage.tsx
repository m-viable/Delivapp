import type { DocCategory, DocsSearchEntry } from '@/lib/docs';
import DocsSearch from './DocsSearch';
import DocsCategoryCard from './DocsCategoryCard';

interface DocsHomepageProps {
  categories: DocCategory[];
  searchIndex: DocsSearchEntry[];
  basePath: string;
  title?: string;
  subtitle?: string;
}

export default function DocsHomepage({
  categories,
  searchIndex,
  basePath,
  title = 'Documentation',
  subtitle = 'Find guides and tutorials to help you get the most out of DelivApp.',
}: DocsHomepageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero / Search */}
      <div className="bg-cream-50 border-b border-cream-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-dark-900 mb-3">
            {title}
          </h1>
          <p className="text-dark-500 mb-8 max-w-xl mx-auto">{subtitle}</p>
          <div className="flex justify-center">
            <DocsSearch
              searchIndex={searchIndex}
              basePath={basePath}
            />
          </div>
        </div>
      </div>

      {/* Category cards grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <DocsCategoryCard
              key={cat.slug}
              category={cat}
              basePath={basePath}
            />
          ))}
        </div>

        {categories.length === 0 && (
          <div className="text-center py-16">
            <p className="text-dark-400 text-lg">
              No documentation available yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
