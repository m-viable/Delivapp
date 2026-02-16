'use client';

import { Component, type ErrorInfo, type ReactNode } from 'react';

/** Error boundary that catches Markdoc rendering errors */
export default class DocsContentErrorBoundary extends Component<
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
