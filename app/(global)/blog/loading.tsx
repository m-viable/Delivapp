export default function BlogLoading() {
  return (
    <section className="py-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title skeleton */}
        <div className="flex justify-center mb-16">
          <div className="h-10 w-32 bg-cream-100 rounded-lg animate-pulse" />
        </div>

        {/* Card grid skeleton */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl bg-cream-50 border border-cream-200 overflow-hidden"
            >
              <div className="aspect-[16/10] bg-cream-100 animate-pulse" />
              <div className="p-6 space-y-3">
                <div className="h-5 w-20 bg-cream-100 rounded-full animate-pulse" />
                <div className="h-6 w-3/4 bg-cream-100 rounded animate-pulse" />
                <div className="h-4 w-full bg-cream-100 rounded animate-pulse" />
                <div className="h-4 w-2/3 bg-cream-100 rounded animate-pulse" />
                <div className="h-3 w-1/2 bg-cream-100 rounded animate-pulse mt-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
