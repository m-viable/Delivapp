import { ApiEndpoint, ApiHeader } from '@/lib/api-docs-data';
import ApiDocsMethodBadge from './ApiDocsMethodBadge';
import ApiDocsParamTable from './ApiDocsParamTable';
import ApiDocsCodeBlock from './ApiDocsCodeBlock';

interface ApiDocsEndpointProps {
  endpoint: ApiEndpoint;
  baseUrl: string;
  authHeaders: ApiHeader[];
}

export default function ApiDocsEndpoint({ endpoint, baseUrl, authHeaders }: ApiDocsEndpointProps) {
  return (
    <div id={endpoint.id} className="api-docs-section rounded-2xl border border-dark-800 overflow-hidden">
      {/* Header */}
      <div className="bg-dark-900 px-5 py-4 border-b border-dark-800 flex flex-wrap items-center gap-3">
        <ApiDocsMethodBadge method={endpoint.method} />
        <code className="text-sm font-mono text-dark-200">{baseUrl}{endpoint.path}</code>
      </div>

      {/* Body */}
      <div className="bg-dark-900/30 px-5 py-5 space-y-6">
        {/* Title + Description */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-1.5">{endpoint.title}</h3>
          <p className="text-sm text-dark-300 leading-relaxed">{endpoint.description}</p>
        </div>

        {/* Notes */}
        {endpoint.notes && endpoint.notes.length > 0 && (
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4">
            <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-2">Notes</p>
            <ul className="space-y-1">
              {endpoint.notes.map((note, i) => (
                <li key={i} className="text-sm text-dark-300 flex gap-2">
                  <span className="text-amber-500 shrink-0">-</span>
                  {note}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Auth Headers */}
        <div>
          <h4 className="text-sm font-semibold text-dark-200 mb-3">Headers</h4>
          <div className="overflow-x-auto rounded-xl border border-dark-800">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-dark-900/50 border-b border-dark-800">
                  <th className="text-left text-dark-400 font-medium py-2.5 px-4 text-xs uppercase tracking-wider">Name</th>
                  <th className="text-left text-dark-400 font-medium py-2.5 px-4 text-xs uppercase tracking-wider">Description</th>
                </tr>
              </thead>
              <tbody>
                {authHeaders.map((header) => (
                  <tr key={header.name} className="border-b border-dark-800/50 hover:bg-dark-900/30">
                    <td className="py-2.5 px-4 font-mono text-sm text-primary-400">{header.name}</td>
                    <td className="py-2.5 px-4 text-sm text-dark-300">{header.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Request Params */}
        {endpoint.requestParams.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-dark-200 mb-3">Request Body</h4>
            <ApiDocsParamTable params={endpoint.requestParams} />
          </div>
        )}

        {/* Response Params */}
        {endpoint.responseParams.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-dark-200 mb-3">Response</h4>
            <ApiDocsParamTable params={endpoint.responseParams} />
          </div>
        )}

        {/* Request Examples */}
        {endpoint.requestExamples.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-dark-200 mb-3">Request Example</h4>
            <ApiDocsCodeBlock examples={endpoint.requestExamples} />
          </div>
        )}

        {/* Response Examples */}
        {endpoint.responseExamples.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-dark-200 mb-3">Response Example</h4>
            <ApiDocsCodeBlock examples={endpoint.responseExamples} />
          </div>
        )}
      </div>
    </div>
  );
}
