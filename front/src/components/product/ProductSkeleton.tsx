import { Skeleton } from '@/components/ui/skeleton';

export const ProductSkeleton = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header Skeleton */}
      <div className="bg-[hsl(51,100%,50%)] h-16">
        <div className="container mx-auto px-4 h-full flex items-center gap-4">
          <Skeleton className="w-32 h-8 bg-yellow-400/50" />
          <Skeleton className="flex-1 h-10 bg-yellow-400/50 rounded" />
        </div>
      </div>

      <main className="container mx-auto px-4 py-4">
        {/* Breadcrumb Skeleton */}
        <div className="flex items-center gap-2 mb-4">
          <Skeleton className="w-24 h-4" />
          <Skeleton className="w-4 h-4" />
          <Skeleton className="w-32 h-4" />
        </div>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Column - Image Gallery Skeleton */}
          <div className="lg:col-span-5 bg-card rounded-lg p-4">
            <div className="flex gap-4">
              {/* Thumbnails Skeleton */}
              <div className="hidden md:flex flex-col gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="w-[70px] h-[70px] rounded" />
                ))}
              </div>

              {/* Main Image Skeleton */}
              <div className="flex-1 flex items-center justify-center">
                <Skeleton className="w-full max-w-[400px] aspect-square rounded" />
              </div>
            </div>
          </div>

          {/* Middle Column - Product Info Skeleton */}
          <div className="lg:col-span-4 bg-card rounded-lg p-6 space-y-4">
            <Skeleton className="w-48 h-4" />
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-32 h-6" />
            <Skeleton className="w-full h-8" />
            <div className="flex items-center gap-2">
              <Skeleton className="w-8 h-4" />
              <Skeleton className="w-24 h-4" />
            </div>
            <Skeleton className="w-24 h-6" />
            <Skeleton className="w-40 h-10" />
            <div className="space-y-2">
              <Skeleton className="w-full h-4" />
              <Skeleton className="w-full h-4" />
              <Skeleton className="w-3/4 h-4" />
            </div>
          </div>

          {/* Right Column - Buy Box Skeleton */}
          <div className="lg:col-span-3">
            <div className="bg-card rounded-lg border border-border p-5 space-y-4">
              <Skeleton className="w-32 h-6 rounded" />
              <Skeleton className="w-full h-4" />
              <Skeleton className="w-24 h-4" />
              <Skeleton className="w-full h-12 rounded-md" />
              <Skeleton className="w-full h-12 rounded-md" />
              <div className="flex items-center gap-3 pt-3 border-t border-border">
                <Skeleton className="w-12 h-12 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="w-24 h-4" />
                  <Skeleton className="w-16 h-3" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description Skeleton */}
        <div className="mt-6 bg-card rounded-lg p-6 md:p-8">
          <Skeleton className="w-32 h-8 mb-6" />
          <div className="space-y-4">
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-3/4 h-4" />
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-5/6 h-4" />
          </div>
        </div>
      </main>
    </div>
  );
};
