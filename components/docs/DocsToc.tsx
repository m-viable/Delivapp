'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { TocHeading } from './DocsContent';

interface DocsTocProps {
  headings: TocHeading[];
  basePath: string;
  categoryLabel?: string;
  categorySlug?: string;
}

export default function DocsToc({
  headings,
  basePath,
  categoryLabel,
  categorySlug,
}: DocsTocProps) {
  const [activeId, setActiveId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const headingElements = headings
      .map((h) => document.getElementById(h.id))
      .filter(Boolean) as HTMLElement[];

    if (headingElements.length === 0) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((e) => e.isIntersecting);
        if (visibleEntries.length > 0) {
          setActiveId(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '0px 0px -80% 0px',
        threshold: 0,
      }
    );

    for (const el of headingElements) {
      observerRef.current.observe(el);
    }

    return () => {
      observerRef.current?.disconnect();
    };
  }, [headings]);

  const handleClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (headings.length === 0) return null;

  const backLinks = (
    <div className="mb-4 space-y-1">
      <Link
        href={basePath}
        className="flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 transition-colors"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        All Docs
      </Link>
      {categoryLabel && categorySlug && (
        <Link
          href={`${basePath}#${categorySlug}`}
          className="flex items-center gap-1.5 text-sm text-dark-400 hover:text-primary-600 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {categoryLabel}
        </Link>
      )}
    </div>
  );

  const headingList = (
    <ul className="space-y-1" role="list">
      {headings.map((heading) => (
        <li key={heading.id}>
          <button
            onClick={() => handleClick(heading.id)}
            aria-current={activeId === heading.id ? 'true' : undefined}
            className={`
              block w-full text-left text-sm py-1 transition-colors duration-150
              ${heading.level === 1 ? 'font-semibold' : ''}
              ${heading.level === 2 ? 'pl-3' : ''}
              ${heading.level === 3 ? 'pl-6' : ''}
              ${
                activeId === heading.id
                  ? 'text-primary-600 font-medium'
                  : 'text-dark-500 hover:text-dark-800'
              }
            `}
          >
            {heading.text}
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      {/* ── Desktop: full ToC with back links ── */}
      <div className="hidden lg:block">
        <nav className="docs-toc" aria-label="Table of contents">
          {backLinks}
          <p className="text-xs font-semibold text-dark-400 uppercase tracking-wider mb-3">
            On this page
          </p>
          {headingList}
        </nav>
      </div>

      {/* ── Mobile: back links + collapsible heading list ── */}
      <div className="lg:hidden">
        {backLinks}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Toggle table of contents"
          className="flex items-center justify-between w-full px-4 py-2.5 bg-cream-50 rounded-lg text-sm font-medium text-dark-700 hover:bg-cream-100 transition-colors"
        >
          <span>On this page</span>
          <svg
            className={`w-4 h-4 transition-transform ${mobileOpen ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {mobileOpen && (
          <div className="mt-2 px-4 py-3 bg-cream-50 rounded-lg">
            {headingList}
          </div>
        )}
      </div>
    </div>
  );
}
