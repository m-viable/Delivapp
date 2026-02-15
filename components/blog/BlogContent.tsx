import React from 'react';
import Markdoc from '@markdoc/markdoc';

interface BlogContentProps {
  content: unknown;
}

export default function BlogContent({ content }: BlogContentProps) {
  if (!content || typeof content !== 'object') return null;

  const contentObj = content as Record<string, unknown>;
  const node = contentObj.node ?? content;
  const transformed = Markdoc.transform(node as Parameters<typeof Markdoc.transform>[0]);
  const rendered = Markdoc.renderers.react(transformed, React);

  return <div className="blog-content">{rendered}</div>;
}
