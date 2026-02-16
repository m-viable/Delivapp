import { ApiParam } from '@/lib/api-docs-data';

function ParamRow({ param, depth = 0 }: { param: ApiParam; depth?: number }) {
  return (
    <>
      <tr className="border-b border-dark-800/50 hover:bg-dark-900/30">
        <td className="py-2.5 px-3 font-mono text-sm">
          <span style={{ paddingLeft: `${depth * 1.25}rem` }} className="flex items-center gap-1.5">
            {depth > 0 && (
              <span className="text-dark-700 text-xs">{'└'}</span>
            )}
            <span className="text-primary-400">{param.name}</span>
          </span>
        </td>
        <td className="py-2.5 px-3 text-sm text-dark-400 font-mono">{param.type}</td>
        <td className="py-2.5 px-3 text-sm text-center">
          {param.required ? (
            <span className="text-coral-400 text-xs font-semibold">Required</span>
          ) : (
            <span className="text-dark-600 text-xs">Optional</span>
          )}
        </td>
        <td className="py-2.5 px-3 text-sm text-dark-300">{param.description}</td>
      </tr>
      {param.children?.map((child) => (
        <ParamRow key={child.name} param={child} depth={depth + 1} />
      ))}
    </>
  );
}

export default function ApiDocsParamTable({ params }: { params: ApiParam[] }) {
  if (!params || params.length === 0) return null;

  return (
    <div className="overflow-x-auto rounded-xl border border-dark-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-dark-900/50 border-b border-dark-800">
            <th className="text-left text-dark-400 font-medium py-2.5 px-3 text-xs uppercase tracking-wider">Parameter</th>
            <th className="text-left text-dark-400 font-medium py-2.5 px-3 text-xs uppercase tracking-wider">Type</th>
            <th className="text-center text-dark-400 font-medium py-2.5 px-3 text-xs uppercase tracking-wider w-24">Required</th>
            <th className="text-left text-dark-400 font-medium py-2.5 px-3 text-xs uppercase tracking-wider">Description</th>
          </tr>
        </thead>
        <tbody>
          {params.map((param) => (
            <ParamRow key={param.name} param={param} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
