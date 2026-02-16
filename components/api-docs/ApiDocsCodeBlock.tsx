'use client';

import { useState } from 'react';
import { ApiCodeExample } from '@/lib/api-docs-data';

const ClipboardIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

export default function ApiDocsCodeBlock({ examples }: { examples: ApiCodeExample[] }) {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!examples || examples.length === 0) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(examples[activeTab].code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = examples[activeTab].code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="rounded-xl border border-dark-700 overflow-hidden">
      {/* Tab bar */}
      <div className="flex items-center bg-dark-900 border-b border-dark-700">
        <div className="flex">
          {examples.map((ex, i) => (
            <button
              key={ex.label}
              onClick={() => setActiveTab(i)}
              className={`px-4 py-2.5 text-xs font-medium transition-colors border-b-2 ${
                activeTab === i
                  ? 'text-primary-400 border-primary-500 bg-dark-800/50'
                  : 'text-dark-400 border-transparent hover:text-dark-300'
              }`}
            >
              {ex.label}
            </button>
          ))}
        </div>
        <button
          onClick={handleCopy}
          className="ml-auto mr-3 flex items-center gap-1.5 text-dark-500 hover:text-dark-300 transition-colors text-xs"
          title="Copy to clipboard"
        >
          {copied ? (
            <>
              <CheckIcon />
              <span className="text-teal-400">Copied!</span>
            </>
          ) : (
            <>
              <ClipboardIcon />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code area */}
      <pre className="bg-dark-950 p-4 overflow-x-auto text-sm leading-relaxed">
        <code className="text-dark-200 font-mono whitespace-pre">
          {examples[activeTab].code}
        </code>
      </pre>
    </div>
  );
}
