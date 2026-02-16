'use client';

import { useState, useEffect, useMemo } from 'react';
import { ApiSection } from '@/lib/api-docs-data';

interface NavItem {
  id: string;
  label: string;
  children?: { id: string; label: string }[];
}

function buildNav(sections: ApiSection[]): NavItem[] {
  return [
    { id: 'getting-started', label: 'Getting Started' },
    { id: 'authentication', label: 'Authentication' },
    ...sections.map((s) => ({
      id: s.id,
      label: s.title,
      children: s.endpoints.map((e) => ({ id: e.id, label: e.title })),
    })),
    { id: 'error-handling', label: 'Error Handling' },
    { id: 'get-api-access', label: 'Get API Access' },
  ];
}

const MenuIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default function ApiDocsSidebar({ sections }: { sections: ApiSection[] }) {
  const [activeId, setActiveId] = useState('getting-started');
  const [mobileOpen, setMobileOpen] = useState(false);
  const nav = useMemo(() => buildNav(sections), [sections]);

  // Close drawer on ESC key
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  // Scroll-spy: watch which section is in the viewport
  useEffect(() => {
    const ids = nav.flatMap((item) => [item.id, ...(item.children?.map((c) => c.id) || [])]);

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the topmost visible section
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-80px 0px -60% 0px',
        threshold: 0,
      }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [nav]);

  const handleClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isActive = (id: string) => activeId === id;
  const isSectionActive = (item: NavItem) =>
    isActive(item.id) || item.children?.some((c) => isActive(c.id));

  const SidebarContent = () => (
    <nav className="space-y-1 text-sm">
      {nav.map((item) => (
        <div key={item.id}>
          <button
            onClick={() => handleClick(item.id)}
            className={`w-full text-left px-3 py-1.5 rounded-lg transition-colors font-medium ${
              isSectionActive(item)
                ? 'text-primary-400 bg-primary-500/5'
                : 'text-dark-400 hover:text-dark-200 hover:bg-dark-900/50'
            }`}
          >
            {item.label}
          </button>

          {/* Children */}
          {item.children && item.children.length > 0 && (
            <div className="ml-3 mt-0.5 space-y-0.5 border-l border-dark-800 pl-3">
              {item.children.map((child) => (
                <button
                  key={child.id}
                  onClick={() => handleClick(child.id)}
                  className={`w-full text-left px-2 py-1 rounded-md transition-colors text-xs ${
                    isActive(child.id)
                      ? 'text-primary-400 bg-primary-500/5'
                      : 'text-dark-500 hover:text-dark-300'
                  }`}
                >
                  {child.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-40 w-12 h-12 bg-primary-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-700 transition-colors"
        aria-label="Open API navigation"
      >
        <MenuIcon />
      </button>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-dark-950 border-r border-dark-800 overflow-y-auto p-5">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-semibold text-dark-500 uppercase tracking-wider">API Reference</span>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-dark-400 hover:text-white transition-colors"
                aria-label="Close navigation"
              >
                <CloseIcon />
              </button>
            </div>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-56 xl:w-64 shrink-0">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-4 pb-8 api-docs-scrollbar">
          <div className="mb-4">
            <span className="text-xs font-semibold text-dark-500 uppercase tracking-wider">API Reference</span>
          </div>
          <SidebarContent />
        </div>
      </aside>
    </>
  );
}
