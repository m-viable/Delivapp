'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { DocCategory } from '@/lib/docs';

interface DocsSidebarProps {
  categories: DocCategory[];
  basePath: string;
  currentSlug?: string;
}

export default function DocsSidebar({
  categories,
  basePath,
  currentSlug,
}: DocsSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Find which category the current article belongs to
  const currentCategory = categories.find((cat) =>
    cat.articles.some((a) => a.slug === currentSlug)
  );

  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    () => new Set(currentCategory ? [currentCategory.slug] : [])
  );

  const toggleCategory = (catSlug: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(catSlug)) {
        next.delete(catSlug);
      } else {
        next.add(catSlug);
      }
      return next;
    });
  };

  const sidebarContent = (
    <nav className="space-y-1">
      <Link
        href={basePath}
        className="block px-3 py-2 text-sm font-medium text-primary-600 hover:text-primary-700 hover:bg-cream-50 rounded-lg mb-2"
      >
        &larr; All Docs
      </Link>
      {categories.map((cat) => {
        const isExpanded = expandedCategories.has(cat.slug);
        const hasCurrentArticle = cat.articles.some(
          (a) => a.slug === currentSlug
        );

        return (
          <div key={cat.slug}>
            <button
              onClick={() => toggleCategory(cat.slug)}
              className={`w-full flex items-center justify-between px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${
                hasCurrentArticle
                  ? 'text-primary-700 bg-primary-50'
                  : 'text-dark-700 hover:bg-cream-50'
              }`}
            >
              <span>{cat.label}</span>
              <svg
                className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            {isExpanded && (
              <ul className="mt-1 ml-3 border-l border-cream-200 pl-3 space-y-0.5">
                {cat.articles.map((article) => (
                  <li key={article.slug}>
                    <Link
                      href={`${basePath}/${article.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-2 py-1.5 text-sm rounded-md transition-colors ${
                        article.slug === currentSlug
                          ? 'text-primary-700 bg-primary-50 font-medium'
                          : 'text-dark-600 hover:text-dark-900 hover:bg-cream-50'
                      }`}
                    >
                      {article.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed bottom-4 right-4 z-40 bg-primary-600 text-white p-3 rounded-full shadow-lg hover:bg-primary-700 transition-colors"
        aria-label="Toggle docs sidebar"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          {mobileOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/30"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 lg:top-24 z-30 lg:z-auto
          h-screen lg:h-[calc(100vh-6rem)]
          w-72 bg-white lg:bg-transparent
          overflow-y-auto
          border-r border-cream-200 lg:border-r-0
          p-4 lg:p-0
          transition-transform lg:transition-none
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
