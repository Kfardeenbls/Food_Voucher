export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      {/* Header Skeleton */}
      <div className="bg-slate-800 border-b border-slate-700 animate-pulse">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="h-8 bg-slate-700 rounded-xl w-48"></div>
            <div className="flex gap-4">
              <div className="h-4 bg-slate-700 rounded w-12"></div>
              <div className="h-4 bg-slate-700 rounded w-20"></div>
              <div className="h-4 bg-slate-700 rounded w-24"></div>
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8 flex-1">
        {/* Title Skeleton */}
        <div className="h-9 bg-slate-800 rounded-xl w-64 mb-8 animate-pulse"></div>

        {/* Main Card Skeleton */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-8 animate-pulse">
          <div className="h-8 bg-slate-700 rounded-xl w-48 mb-4"></div>
          <div className="h-4 bg-slate-700 rounded w-64 mb-6"></div>

          {/* Grid Cards Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 border border-slate-700 rounded-2xl bg-slate-900 animate-pulse">
              <div className="h-6 bg-slate-700 rounded w-32 mb-2"></div>
              <div className="h-4 bg-slate-700 rounded w-48"></div>
            </div>
            <div className="p-6 border border-slate-700 rounded-2xl bg-slate-900 animate-pulse">
              <div className="h-6 bg-slate-700 rounded w-36 mb-2"></div>
              <div className="h-4 bg-slate-700 rounded w-52"></div>
            </div>
          </div>
        </div>

        {/* Info Card Skeleton */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 animate-pulse">
          <div className="h-6 bg-slate-700 rounded w-24 mb-2"></div>
          <div className="h-4 bg-slate-700 rounded w-80"></div>
        </div>
      </main>
    </div>
  );
}
