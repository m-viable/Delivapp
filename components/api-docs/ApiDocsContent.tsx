import { API_DOCS_DATA } from '@/lib/api-docs-data';
import ApiDocsQuickStart from './ApiDocsQuickStart';
import ApiDocsSection from './ApiDocsSection';
import ApiDocsStatusTable from './ApiDocsStatusTable';
import ApiDocsCta from './ApiDocsCta';

export default function ApiDocsContent() {
  const data = API_DOCS_DATA;

  return (
    <div className="flex-1 min-w-0 space-y-16 pb-16">
      {/* Quick Start + Auth */}
      <ApiDocsQuickStart data={data} />

      {/* API Sections */}
      {data.sections.map((section) => (
        <ApiDocsSection
          key={section.id}
          section={section}
          authHeaders={data.auth.headers}
        />
      ))}

      {/* Error Handling */}
      <section id="error-handling" className="api-docs-section space-y-4">
        <h2 className="text-2xl font-bold text-white">Error Handling</h2>
        <p className="text-sm text-dark-300 leading-relaxed">
          The API uses standard HTTP status codes to indicate success or failure of requests.
          Below are the common response codes you may encounter.
        </p>

        <div className="overflow-x-auto rounded-xl border border-dark-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-dark-900/50 border-b border-dark-800">
                <th className="text-left text-dark-400 font-medium py-2.5 px-4 text-xs uppercase tracking-wider w-20">Code</th>
                <th className="text-left text-dark-400 font-medium py-2.5 px-4 text-xs uppercase tracking-wider w-36">Status</th>
                <th className="text-left text-dark-400 font-medium py-2.5 px-4 text-xs uppercase tracking-wider">Description</th>
              </tr>
            </thead>
            <tbody>
              {data.errorCodes.map((error) => (
                <tr key={error.code} className="border-b border-dark-800/50 hover:bg-dark-900/30">
                  <td className="py-2.5 px-4">
                    <span
                      className={`inline-flex items-center justify-center w-12 h-7 rounded-lg font-mono text-xs font-bold ${
                        error.code >= 500
                          ? 'bg-red-500/10 text-red-400'
                          : error.code >= 400
                          ? 'bg-amber-500/10 text-amber-400'
                          : 'bg-teal-500/10 text-teal-400'
                      }`}
                    >
                      {error.code}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 font-mono text-sm text-dark-200">{error.meaning}</td>
                  <td className="py-2.5 px-4 text-sm text-dark-300">{error.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-primary-500/5 border border-primary-500/20 rounded-xl p-4">
          <p className="text-xs font-semibold text-primary-400 uppercase tracking-wider mb-2">Tip</p>
          <p className="text-sm text-dark-300">
            Always check the HTTP status code first. For <code className="text-primary-400 bg-dark-800 px-1.5 py-0.5 rounded text-xs">200 OK</code> responses,
            parse the response body for operation-specific result data.
            For error responses, the body may contain additional error details.
          </p>
        </div>
      </section>

      {/* Webhook Statuses (displayed as part of the webhook section but also accessible separately) */}
      <section id="webhook-statuses" className="api-docs-section space-y-4">
        <h2 className="text-2xl font-bold text-white">Webhook Delivery Statuses</h2>
        <p className="text-sm text-dark-300 leading-relaxed">
          When you configure a webhook URL, DelivApp will send delivery status updates
          to your endpoint. Each update includes a status code indicating the current
          state of the delivery.
        </p>
        <ApiDocsStatusTable statuses={data.webhookStatuses} />
      </section>

      {/* CTA */}
      <ApiDocsCta />
    </div>
  );
}
