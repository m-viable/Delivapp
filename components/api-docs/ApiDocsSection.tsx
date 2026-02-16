import { ApiSection, ApiHeader } from '@/lib/api-docs-data';
import ApiDocsEndpoint from './ApiDocsEndpoint';

interface ApiDocsSectionProps {
  section: ApiSection;
  authHeaders: ApiHeader[];
}

export default function ApiDocsSection({ section, authHeaders }: ApiDocsSectionProps) {
  return (
    <section id={section.id} className="api-docs-section space-y-6">
      {/* Section Header */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">{section.title}</h2>
        <p className="text-sm text-dark-300 leading-relaxed">{section.description}</p>
        {section.baseUrl && (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs text-dark-500 uppercase tracking-wider font-medium">Base URL</span>
            <code className="text-sm font-mono text-primary-400 bg-dark-900 px-3 py-1 rounded-lg border border-dark-800">
              {section.baseUrl}
            </code>
          </div>
        )}
      </div>

      {/* Endpoints */}
      <div className="space-y-8">
        {section.endpoints.map((endpoint) => (
          <ApiDocsEndpoint
            key={endpoint.id}
            endpoint={endpoint}
            baseUrl={section.baseUrl}
            authHeaders={authHeaders}
          />
        ))}
      </div>
    </section>
  );
}
