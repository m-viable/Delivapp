import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import Markdoc, { type Node, type RenderableTreeNode } from '@markdoc/markdoc';

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

interface DocsContentProps {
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

/** Generate a URL-friendly slug from text */
function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s\u0590-\u05FF\u0400-\u04FF-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Recursively extract text from a Markdoc AST node */
function getNodeText(node: Node): string {
  if (typeof node === 'string') return node;
  if (!node || typeof node !== 'object') return '';

  const obj = node as unknown as Record<string, unknown>;

  // Text nodes store content in attributes.content
  const attrs = obj.attributes as Record<string, unknown> | undefined;
  if (attrs && typeof attrs.content === 'string') {
    return attrs.content;
  }

  // Recurse into children
  const children = obj.children;
  if (Array.isArray(children) && children.length > 0) {
    return children.map((child) => getNodeText(child as Node)).join('');
  }

  return '';
}

/** Walk the AST and extract h2/h3 headings */
function extractHeadingsFromAst(node: Node): TocHeading[] {
  const headings: TocHeading[] = [];

  function walk(n: unknown) {
    if (!n || typeof n !== 'object') return;
    const obj = n as Record<string, unknown>;

    if (obj.type === 'heading') {
      const attrs = obj.attributes as Record<string, unknown> | undefined;
      const level = (attrs?.level as number) || 0;
      const text = getNodeText(n as Node);
      if (level === 1 || level === 2 || level === 3) {
        if (text.trim()) {
          headings.push({
            id: slugifyHeading(text),
            text: text.trim(),
            level,
          });
        }
      }
    }

    const children = obj.children;
    if (Array.isArray(children)) {
      for (const child of children) walk(child);
    }
  }

  walk(node);
  return headings;
}

/** Add id attributes to heading nodes in the transformed tree */
function addHeadingIds(tree: RenderableTreeNode): RenderableTreeNode {
  if (!tree || typeof tree !== 'object') return tree;
  if (Array.isArray(tree)) return tree.map(addHeadingIds) as unknown as RenderableTreeNode;

  const obj = tree as Record<string, unknown>;
  const name = obj.name || obj.$$mdtype;

  if (
    typeof name === 'string' &&
    /^h[1-3]$/.test(name) &&
    obj.children
  ) {
    const children = obj.children as unknown[];
    const text = children
      .map((c) => (typeof c === 'string' ? c : ''))
      .join('');
    const id = slugifyHeading(text);

    return {
      ...obj,
      attributes: { ...(obj.attributes as Record<string, unknown> || {}), id },
      children: Array.isArray(obj.children)
        ? (obj.children as RenderableTreeNode[]).map(addHeadingIds)
        : obj.children,
    } as unknown as RenderableTreeNode;
  }

  if (Array.isArray(obj.children)) {
    return {
      ...obj,
      children: (obj.children as RenderableTreeNode[]).map(addHeadingIds),
    } as unknown as RenderableTreeNode;
  }

  return tree;
}

/**
 * Extract ToC headings from raw Markdoc content.
 * Call this from the server component to pass headings to DocsToc.
 */
export function extractHeadings(content: unknown): TocHeading[] {
  if (!content || typeof content !== 'object') return [];
  const contentObj = content as Record<string, unknown>;
  const node = contentObj.node ?? content;
  if (!isMarkdocNode(node)) return [];
  return extractHeadingsFromAst(node);
}

/**
 * Extract all readable text from Markdoc content (for word counting).
 */
export function extractTextContent(content: unknown): string {
  if (!content || typeof content !== 'object') return '';
  const contentObj = content as Record<string, unknown>;
  const node = contentObj.node ?? content;
  if (!isMarkdocNode(node)) return '';
  return getNodeText(node);
}

/** Error boundary that catches Markdoc rendering errors */
class DocsContentErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[DocsContent] Rendering error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="docs-content p-6 bg-cream-50 rounded-xl text-center">
          <p className="text-dark-500 text-sm">
            This article could not be rendered. Please try refreshing the page.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function DocsContentInner({ content }: DocsContentProps) {
  if (!content || typeof content !== 'object') return null;

  const contentObj = content as Record<string, unknown>;
  const node = contentObj.node ?? content;

  if (!isMarkdocNode(node)) {
    if (process.env.NODE_ENV === 'development') {
      console.error('[DocsContent] Invalid Markdoc content structure:', content);
    }
    return null;
  }

  const transformed = Markdoc.transform(node);
  const withIds = addHeadingIds(transformed);
  const rendered = Markdoc.renderers.react(withIds, React);

  return <div className="docs-content">{rendered}</div>;
}

export default function DocsContent({ content }: DocsContentProps) {
  return (
    <DocsContentErrorBoundary>
      <DocsContentInner content={content} />
    </DocsContentErrorBoundary>
  );
}
