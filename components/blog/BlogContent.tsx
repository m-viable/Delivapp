import React from 'react';
import Markdoc, { type Node } from '@markdoc/markdoc';

interface BlogContentProps {
  content: unknown;
}

/** Type guard to check if a value looks like a Markdoc AST node */
function isMarkdocNode(value: unknown): value is Node {
  return (
    typeof value === 'object' &&
    value !== null &&
    'type' in value &&
    typeof (value as Record<string, unknown>).type === 'string'
  );
}

export default function BlogContent({ content }: BlogContentProps) {
  if (!content || typeof content !== 'object') return null;

  // Keystatic markdoc fields return { node: MarkdocAST } or the AST directly
  const contentObj = content as Record<string, unknown>;
  const node = contentObj.node ?? content;

  if (!isMarkdocNode(node)) {
    if (process.env.NODE_ENV === 'development') {
      console.error('[BlogContent] Invalid Markdoc content structure:', content);
    }
    return null;
  }

  const transformed = Markdoc.transform(node);
  const rendered = Markdoc.renderers.react(transformed, React);

  return <div className="blog-content">{rendered}</div>;
}
