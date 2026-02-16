import { WebhookStatus } from '@/lib/api-docs-data';

export default function ApiDocsStatusTable({ statuses }: { statuses: WebhookStatus[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-dark-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-dark-900/50 border-b border-dark-800">
            <th className="text-left text-dark-400 font-medium py-2.5 px-4 text-xs uppercase tracking-wider w-20">Code</th>
            <th className="text-left text-dark-400 font-medium py-2.5 px-4 text-xs uppercase tracking-wider">Status Name</th>
            <th className="text-left text-dark-400 font-medium py-2.5 px-4 text-xs uppercase tracking-wider">Description</th>
          </tr>
        </thead>
        <tbody>
          {statuses.map((status) => (
            <tr key={status.code} className="border-b border-dark-800/50 hover:bg-dark-900/30">
              <td className="py-2.5 px-4">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-primary-500/10 text-primary-400 font-mono text-xs font-bold">
                  {status.code}
                </span>
              </td>
              <td className="py-2.5 px-4 font-mono text-sm text-dark-200">{status.name}</td>
              <td className="py-2.5 px-4 text-sm text-dark-300">{status.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
