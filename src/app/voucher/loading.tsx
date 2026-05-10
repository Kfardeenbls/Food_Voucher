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

        {/* Grid Layout Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Card Skeleton */}
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 animate-pulse">
            <div className="h-7 bg-slate-700 rounded-xl w-40 mb-5"></div>
            <div className="space-y-5">
              <div>
                <div className="h-4 bg-slate-700 rounded w-20 mb-2"></div>
                <div className="h-10 bg-slate-700 rounded-xl"></div>
              </div>
              <div>
                <div className="h-4 bg-slate-700 rounded w-12 mb-2"></div>
                <div className="h-10 bg-slate-700 rounded-xl"></div>
              </div>
              <div>
                <div className="h-4 bg-slate-700 rounded w-16 mb-2"></div>
                <div className="h-10 bg-slate-700 rounded-xl"></div>
              </div>
              <div className="h-11 bg-blue-600 rounded-xl"></div>
            </div>
          </div>

          {/* Table Card Skeleton */}
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 animate-pulse">
            <div className="h-7 bg-slate-700 rounded-xl w-32 mb-4"></div>
            {/* Table Header */}
            <div className="rounded-2xl border border-slate-700 overflow-hidden mb-4">
              <div className="bg-slate-700 h-12"></div>
            </div>
            {/* Table Rows */}
            <div className="space-y-3">
              <div className="h-12 bg-slate-700 rounded-xl"></div>
              <div className="h-12 bg-slate-700 rounded-xl"></div>
              <div className="h-12 bg-slate-700 rounded-xl"></div>
            </div>
          </div>
        </div>

        {/* Summary Card Skeleton */}
        <div className="mt-8 bg-slate-800 border border-slate-700 rounded-2xl p-6 animate-pulse">
          <div className="h-7 bg-slate-700 rounded-xl w-40 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900 border border-slate-600 p-4 rounded-xl">
              <div className="h-4 bg-slate-700 rounded w-20 mb-2"></div>
              <div className="h-6 bg-slate-700 rounded w-8"></div>
            </div>
            <div className="bg-slate-900 border border-slate-600 p-4 rounded-xl">
              <div className="h-4 bg-slate-700 rounded w-24 mb-2"></div>
              <div className="h-6 bg-slate-700 rounded w-12"></div>
            </div>
            <div className="bg-slate-900 border border-slate-600 p-4 rounded-xl">
              <div className="h-4 bg-slate-700 rounded w-16 mb-2"></div>
              <div className="h-6 bg-slate-700 rounded w-16"></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
