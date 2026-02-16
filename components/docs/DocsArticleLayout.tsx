import Link from 'next/link';
import type { DocArticle, DocCategory, DocsSearchEntry } from '@/lib/docs';
import type { TocHeading } from './DocsContent';
import { extractTextContent } from './DocsContent';
import DocsContent from './DocsContent';
import DocsContentErrorBoundary from './DocsContentErrorBoundary';
import DocsSearch from './DocsSearch';
import DocsToc from './DocsToc';
import DocsFeedback from './DocsFeedback';

interface DocsArticleLayoutProps {
  article: DocArticle;
  categories: DocCategory[];
  basePath: string;
  /** Headings extracted from Markdoc AST for the Table of Contents */
  headings: TocHeading[];
  /** Search index for the docs search bar */
  searchIndex: DocsSearchEntry[];
  /** Optional related articles resolved from relatedSlugs */
  relatedArticles?: DocArticle[];
}

/** Estimate reading time from actual text content (~200 words/min) */
function estimateReadingTime(content: unknown): number {
  const text = extractTextContent(content);
  if (!text) return 0;
  const wordCount = text.split(/\s+/).filter((w) => w.length > 0).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

export default function DocsArticleLayout({
  article,
  categories,
  basePath,
  headings,
  searchIndex,
  relatedArticles = [],
}: DocsArticleLayoutProps) {
  const category = categories.find((c) => c.slug === article.category);
  const categoryArticles = category?.articles || [];
  const currentIndex = categoryArticles.findIndex(
    (a) => a.slug === article.slug
  );
  const prevArticle = currentIndex > 0 ? categoryArticles[currentIndex - 1] : null;
  const nextArticle =
    currentIndex < categoryArticles.length - 1
      ? categoryArticles[currentIndex + 1]
      : null;

  const formattedDate = article.lastUpdated
    ? new Date(article.lastUpdated).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null;

  const readingTime = estimateReadingTime(article.content);

  const tocProps = {
    headings,
    basePath,
    categoryLabel: category?.label,
    categorySlug: category?.slug,
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:flex lg:gap-8">
          {/* Desktop sidebar: sticky ToC */}
          <div className="hidden lg:block w-56 flex-shrink-0">
            <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-4">
              <DocsToc {...tocProps} />
            </div>
          </div>

          {/* Main content */}
          <article className="flex-1 min-w-0 max-w-3xl">
            {/* Search bar — aligned with content */}
            <div className="mb-6">
              <DocsSearch searchIndex={searchIndex} basePath={basePath} placeholder="Search docs..." />
            </div>

            {/* Mobile: inline ToC above the article */}
            <div className="lg:hidden mb-6">
              <DocsToc {...tocProps} />
            </div>

            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-sm text-dark-400 mb-6">
              <Link
                href={basePath}
                className="hover:text-primary-600 transition-colors"
              >
                Docs
              </Link>
              <span>/</span>
              <Link
                href={`${basePath}#${category?.slug || ''}`}
                className="hover:text-primary-600 transition-colors"
              >
                {category?.label || article.category}
              </Link>
              {article.subcategory && (
                <>
                  <span>/</span>
                  <span className="text-dark-600">{article.subcategory}</span>
                </>
              )}
            </nav>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4 leading-tight">
              {article.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 text-sm text-dark-400 mb-8">
              {formattedDate && <span>Updated {formattedDate}</span>}
              {readingTime > 0 && (
                <>
                  <span className="text-cream-300">&middot;</span>
                  <span>{readingTime} min read</span>
                </>
              )}
              {article.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-dark-500 bg-cream-100 px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Content */}
            {article.content != null && (
              <DocsContentErrorBoundary>
                <DocsContent content={article.content} />
              </DocsContentErrorBoundary>
            )}

            {/* Feedback */}
            <DocsFeedback slug={article.slug} />

            {/* Related articles */}
            {relatedArticles.length > 0 && (
              <div className="mt-12 pt-8 border-t border-cream-200">
                <h3 className="text-lg font-semibold text-dark-900 mb-4">
                  Related Articles
                </h3>
                <ul className="space-y-2">
                  {relatedArticles.map((related) => (
                    <li key={related.slug}>
                      <Link
                        href={`${basePath}/${related.slug}`}
                        className="text-primary-600 hover:text-primary-700 text-sm hover:underline"
                      >
                        {related.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Prev / Next navigation */}
            {(prevArticle || nextArticle) && (
              <div className="mt-12 pt-8 border-t border-cream-200 flex justify-between gap-4">
                {prevArticle ? (
                  <Link
                    href={`${basePath}/${prevArticle.slug}`}
                    className="group flex-1"
                  >
                    <span className="text-xs text-dark-400 group-hover:text-primary-600">
                      &larr; Previous
                    </span>
                    <div className="text-sm font-medium text-dark-700 group-hover:text-primary-600 transition-colors mt-0.5">
                      {prevArticle.title}
                    </div>
                  </Link>
                ) : (
                  <div />
                )}
                {nextArticle ? (
                  <Link
                    href={`${basePath}/${nextArticle.slug}`}
                    className="group flex-1 text-right"
                  >
                    <span className="text-xs text-dark-400 group-hover:text-primary-600">
                      Next &rarr;
                    </span>
                    <div className="text-sm font-medium text-dark-700 group-hover:text-primary-600 transition-colors mt-0.5">
                      {nextArticle.title}
                    </div>
                  </Link>
                ) : (
                  <div />
                )}
              </div>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}
