import { API_DOCS_DATA } from '@/lib/api-docs-data';
import ApiDocsSidebar from './ApiDocsSidebar';
import ApiDocsContent from './ApiDocsContent';

export default function ApiDocsLayout() {
  const data = API_DOCS_DATA;

  return (
    <div className="api-docs bg-dark-950 min-h-screen">
      {/* Hero Header */}
      <div className="bg-gradient-to-b from-dark-900 to-dark-950 border-b border-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-mono font-semibold">
                  v{data.version}
                </span>
                <span className="text-xs text-dark-500">
                  Last updated: {data.lastUpdated}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                Data Integration API
              </h1>
              <p className="text-dark-300 text-sm sm:text-base max-w-2xl">
                Programmatically create and manage delivery orders, track couriers, and receive
                real-time webhook updates through the DelivApp platform.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-dark-500">Base URL:</span>
              <code className="text-sm font-mono text-primary-400 bg-dark-900 px-3 py-1.5 rounded-lg border border-dark-800">
                {data.baseUrl}
              </code>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar + Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex gap-10">
          <ApiDocsSidebar sections={data.sections} />
          <ApiDocsContent />
        </div>
      </div>
    </div>
  );
}
