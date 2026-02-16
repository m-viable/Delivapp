'use client';

import { useState } from 'react';

interface DocsTagFilterProps {
  availableTags: string[];
  onFilterChange: (selectedTags: string[]) => void;
}

const AUDIENCE_TAGS = ['admin', 'merchant', 'operator', 'dispatcher'];

export default function DocsTagFilter({
  availableTags,
  onFilterChange,
}: DocsTagFilterProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Show audience tags first, then other tags
  const audienceTags = availableTags.filter((t) =>
    AUDIENCE_TAGS.includes(t.toLowerCase())
  );
  const otherTags = availableTags.filter(
    (t) => !AUDIENCE_TAGS.includes(t.toLowerCase())
  );
  const sortedTags = [...audienceTags, ...otherTags];

  const toggleTag = (tag: string) => {
    const next = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];
    setSelectedTags(next);
    onFilterChange(next);
  };

  if (sortedTags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by tags">
      {sortedTags.map((tag) => {
        const isSelected = selectedTags.includes(tag);
        return (
          <button
            key={tag}
            onClick={() => toggleTag(tag)}
            aria-pressed={isSelected}
            className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
              isSelected
                ? 'bg-primary-600 text-white'
                : 'bg-cream-100 text-dark-500 hover:bg-cream-200'
            }`}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}
