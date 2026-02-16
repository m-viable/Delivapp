'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import type { DocsSearchEntry } from '@/lib/docs';

interface DocsSearchProps {
  searchIndex: DocsSearchEntry[];
  basePath: string;
  placeholder?: string;
}

export default function DocsSearch({
  searchIndex,
  basePath,
  placeholder = 'Search docs...',
}: DocsSearchProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    return searchIndex
      .filter(
        (entry) =>
          entry.title.toLowerCase().includes(q) ||
          entry.description.toLowerCase().includes(q) ||
          entry.tags.some((tag) => tag.toLowerCase().includes(q)) ||
          entry.categoryLabel.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [query, searchIndex]);

  const showResults = isFocused && query.trim().length > 0;

  return (
    <div className="relative w-full max-w-2xl">
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-cream-200 bg-white text-dark-900 placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
        />
      </div>

      {showResults && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-xl border border-cream-200 shadow-lg z-50 overflow-hidden">
          {results.length === 0 ? (
            <div className="px-4 py-3 text-sm text-dark-400">
              No results found
            </div>
          ) : (
            <ul>
              {results.map((entry) => (
                <li key={entry.slug}>
                  <Link
                    href={`${basePath}/${entry.slug}`}
                    className="block px-4 py-3 hover:bg-cream-50 transition-colors border-b border-cream-100 last:border-b-0"
                  >
                    <div className="text-sm font-medium text-dark-900">
                      {entry.title}
                    </div>
                    <div className="text-xs text-dark-400 mt-0.5">
                      {entry.categoryLabel}
                      {entry.description && ` — ${entry.description.slice(0, 80)}${entry.description.length > 80 ? '...' : ''}`}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
