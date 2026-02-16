export default function DocsLoading() {
  return (
    <section className="min-h-screen bg-white">
      {/* Hero skeleton */}
      <div className="bg-cream-50 border-b border-cream-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <div className="h-10 w-48 bg-cream-100 rounded-lg animate-pulse mx-auto mb-3" />
          <div className="h-5 w-80 bg-cream-100 rounded animate-pulse mx-auto mb-8" />
          <div className="h-12 w-full max-w-2xl bg-cream-100 rounded-xl animate-pulse mx-auto" />
        </div>
      </div>

      {/* Card grid skeleton */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-cream-200 bg-cream-50 p-6"
            >
              <div className="h-8 w-8 bg-cream-100 rounded animate-pulse mb-3" />
              <div className="h-6 w-2/3 bg-cream-100 rounded animate-pulse mb-2" />
              <div className="h-4 w-full bg-cream-100 rounded animate-pulse mb-4" />
              <div className="space-y-2">
                <div className="h-4 w-3/4 bg-cream-100 rounded animate-pulse" />
                <div className="h-4 w-1/2 bg-cream-100 rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
