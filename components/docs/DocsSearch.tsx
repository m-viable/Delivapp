'use client';

import { useState, useMemo, useRef, useCallback, useEffect } from 'react';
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
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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

  const closeDropdown = useCallback(() => {
    setIsFocused(false);
  }, []);

  // Close on Escape key
  useEffect(() => {
    if (!showResults) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDropdown();
        inputRef.current?.blur();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showResults, closeDropdown]);

  // Close when clicking outside the container
  useEffect(() => {
    if (!isFocused) return;
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        closeDropdown();
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [isFocused, closeDropdown]);

  return (
    <div className="relative w-full max-w-2xl" ref={containerRef}>
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={showResults}
          aria-label="Search documentation"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-cream-200 bg-white text-dark-900 placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
        />
      </div>

      {showResults && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-xl border border-cream-200 shadow-lg z-50 overflow-hidden" role="listbox">
          {results.length === 0 ? (
            <div className="px-4 py-3 text-sm text-dark-400">
              No results found
            </div>
          ) : (
            <ul>
              {results.map((entry) => (
                <li key={entry.slug} role="option">
                  <Link
                    href={`${basePath}/${entry.slug}`}
                    onMouseDown={(e) => {
                      // Prevent blur from closing dropdown before navigation
                      e.preventDefault();
                    }}
                    onClick={closeDropdown}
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
