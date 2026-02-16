import { HttpMethod } from '@/lib/api-docs-data';

const METHOD_COLORS: Record<HttpMethod, string> = {
  GET: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
  POST: 'bg-primary-500/20 text-primary-400 border-primary-500/30',
  PUT: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  DELETE: 'bg-red-500/20 text-red-400 border-red-500/30',
  PATCH: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
};

export default function ApiDocsMethodBadge({ method }: { method: HttpMethod }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-md border text-xs font-bold font-mono uppercase tracking-wide ${METHOD_COLORS[method]}`}
    >
      {method}
    </span>
  );
}
