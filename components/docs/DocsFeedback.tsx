'use client';

import { useState, useEffect } from 'react';

interface DocsFeedbackProps {
  slug: string;
}

export default function DocsFeedback({ slug }: DocsFeedbackProps) {
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);

  // Load previously saved feedback after mount to avoid hydration mismatch
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('docs-feedback') || '{}');
      if (stored[slug] === 'up' || stored[slug] === 'down') {
        setFeedback(stored[slug]);
      }
    } catch {
      // Silently fail if localStorage is unavailable
    }
  }, [slug]);

  const handleFeedback = (value: 'up' | 'down') => {
    setFeedback(value);
    try {
      const stored = JSON.parse(localStorage.getItem('docs-feedback') || '{}');
      stored[slug] = value;
      localStorage.setItem('docs-feedback', JSON.stringify(stored));
    } catch {
      // Silently fail if localStorage is unavailable
    }
  };

  return (
    <div className="docs-feedback mt-12 pt-8 border-t border-cream-200">
      <div className="flex items-center gap-4">
        <span className="text-sm text-dark-500">Was this article helpful?</span>
        <div className="flex gap-2">
          <button
            onClick={() => handleFeedback('up')}
            className={`
              inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-colors
              ${
                feedback === 'up'
                  ? 'bg-green-100 text-green-700 border border-green-300'
                  : 'bg-cream-50 text-dark-500 border border-cream-200 hover:bg-green-50 hover:text-green-600 hover:border-green-200'
              }
            `}
            disabled={feedback !== null}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
              />
            </svg>
            Yes
          </button>
          <button
            onClick={() => handleFeedback('down')}
            className={`
              inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-colors
              ${
                feedback === 'down'
                  ? 'bg-red-100 text-red-700 border border-red-300'
                  : 'bg-cream-50 text-dark-500 border border-cream-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200'
              }
            `}
            disabled={feedback !== null}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.096c.5 0 .905-.405.905-.904 0-.715.211-1.413.608-2.008L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5"
              />
            </svg>
            No
          </button>
        </div>
      </div>
      {feedback && (
        <p className="mt-2 text-xs text-dark-400">
          {feedback === 'up'
            ? 'Thanks for the feedback!'
            : 'Thanks for letting us know. We\'ll work on improving this article.'}
        </p>
      )}
    </div>
  );
}
