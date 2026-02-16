import { ApiDocsData } from '@/lib/api-docs-data';

export default function ApiDocsQuickStart({ data }: { data: ApiDocsData }) {
  return (
    <div className="space-y-10">
      {/* Getting Started */}
      <section id="getting-started" className="api-docs-section space-y-4">
        <h2 className="text-2xl font-bold text-white">Getting Started</h2>
        <p className="text-sm text-dark-300 leading-relaxed">
          The DelivApp Data Integration API enables you to programmatically create and manage delivery orders,
          track courier status, and receive real-time webhook updates. This guide covers everything you need
          to integrate with our platform.
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-dark-900 rounded-xl border border-dark-800 p-4">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-7 rounded-lg bg-primary-500/15 flex items-center justify-center text-primary-400 text-xs font-bold">1</span>
              <h3 className="text-sm font-semibold text-white">Get API Credentials</h3>
            </div>
            <p className="text-xs text-dark-400 leading-relaxed">
              Contact our team to receive your <code className="text-primary-400 bg-dark-800 px-1.5 py-0.5 rounded text-[11px]">Application ID</code> and <code className="text-primary-400 bg-dark-800 px-1.5 py-0.5 rounded text-[11px]">API Key</code>.
            </p>
          </div>
          <div className="bg-dark-900 rounded-xl border border-dark-800 p-4">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-7 rounded-lg bg-primary-500/15 flex items-center justify-center text-primary-400 text-xs font-bold">2</span>
              <h3 className="text-sm font-semibold text-white">Authenticate Requests</h3>
            </div>
            <p className="text-xs text-dark-400 leading-relaxed">
              Include your credentials in the request headers for every API call.
            </p>
          </div>
          <div className="bg-dark-900 rounded-xl border border-dark-800 p-4">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-7 rounded-lg bg-primary-500/15 flex items-center justify-center text-primary-400 text-xs font-bold">3</span>
              <h3 className="text-sm font-semibold text-white">Create Your First Order</h3>
            </div>
            <p className="text-xs text-dark-400 leading-relaxed">
              Use the General Order API or Bidding API to create delivery orders.
            </p>
          </div>
          <div className="bg-dark-900 rounded-xl border border-dark-800 p-4">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-7 h-7 rounded-lg bg-primary-500/15 flex items-center justify-center text-primary-400 text-xs font-bold">4</span>
              <h3 className="text-sm font-semibold text-white">Set Up Webhooks</h3>
            </div>
            <p className="text-xs text-dark-400 leading-relaxed">
              Configure webhook endpoints to receive real-time delivery status updates.
            </p>
          </div>
        </div>
      </section>

      {/* Authentication */}
      <section id="authentication" className="api-docs-section space-y-4">
        <h2 className="text-2xl font-bold text-white">Authentication</h2>
        <p className="text-sm text-dark-300 leading-relaxed">
          {data.auth.description}
        </p>

        <div className="overflow-x-auto rounded-xl border border-dark-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-dark-900/50 border-b border-dark-800">
                <th className="text-left text-dark-400 font-medium py-2.5 px-4 text-xs uppercase tracking-wider">Header</th>
                <th className="text-left text-dark-400 font-medium py-2.5 px-4 text-xs uppercase tracking-wider">Description</th>
              </tr>
            </thead>
            <tbody>
              {data.auth.headers.map((header) => (
                <tr key={header.name} className="border-b border-dark-800/50 hover:bg-dark-900/30">
                  <td className="py-2.5 px-4 font-mono text-sm text-primary-400">{header.name}</td>
                  <td className="py-2.5 px-4 text-sm text-dark-300">{header.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Example cURL */}
        <div className="rounded-xl border border-dark-700 overflow-hidden">
          <div className="bg-dark-900 border-b border-dark-700 px-4 py-2.5">
            <span className="text-xs font-medium text-dark-400">Example Request Headers</span>
          </div>
          <pre className="bg-dark-950 p-4 overflow-x-auto text-sm leading-relaxed">
            <code className="text-dark-200 font-mono whitespace-pre">{`curl -X POST ${data.baseUrl}/delivery \\
  -H "Content-Type: application/json" \\
  -H "X-Parse-Application-Id: YOUR_APP_ID" \\
  -H "X-Parse-REST-API-Key: YOUR_API_KEY" \\
  -d '{ ... }'`}</code>
          </pre>
        </div>
      </section>
    </div>
  );
}
