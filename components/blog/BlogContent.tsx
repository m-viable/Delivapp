import React from 'react';
import Markdoc from '@markdoc/markdoc';

interface BlogContentProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  content: any;
}

export default function BlogContent({ content }: BlogContentProps) {
  const node = content?.node ?? content;
  const transformed = Markdoc.transform(node);
  const rendered = Markdoc.renderers.react(transformed, React);

  return <div className="blog-content">{rendered}</div>;
}
