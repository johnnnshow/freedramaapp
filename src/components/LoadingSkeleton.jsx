export default function LoadingSkeleton({ type = 'card' }) {
  if (type === 'card') {
    return (
      <div className="rounded-2xl bg-bg-card border border-white/5 overflow-hidden">
        <div className="h-40 shimmer" />
        <div className="p-5 space-y-3">
          <div className="h-4 w-20 shimmer rounded-full" />
          <div className="h-5 w-3/4 shimmer rounded" />
          <div className="h-3 w-full shimmer rounded" />
          <div className="h-3 w-2/3 shimmer rounded" />
        </div>
      </div>
    );
  }

  if (type === 'banner') {
    return (
      <div className="w-full">
        <div className="h-64 sm:h-80 md:h-96 shimmer rounded-2xl" />
        <div className="mt-6 space-y-3">
          <div className="h-8 w-1/2 shimmer rounded" />
          <div className="h-4 w-3/4 shimmer rounded" />
          <div className="h-4 w-2/3 shimmer rounded" />
        </div>
      </div>
    );
  }

  return <div className="h-32 shimmer rounded-2xl" />;
}
