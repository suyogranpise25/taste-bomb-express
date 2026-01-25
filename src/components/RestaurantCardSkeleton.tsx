import { Card, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function RestaurantCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="p-0">
        {/* Image Skeleton */}
        <div className="relative h-32 overflow-hidden">
          <Skeleton className="w-full h-full" />
          
          {/* Favorite Button Skeleton */}
          <Skeleton className="absolute top-2 left-2 w-8 h-8 rounded-full" />
          
          {/* Rating Badge Skeleton */}
          <Skeleton className="absolute top-2 right-2 w-14 h-6 rounded-full" />
          
          {/* Category Badge Skeleton */}
          <Skeleton className="absolute bottom-2 left-2 w-24 h-5 rounded-full" />
        </div>

        {/* Restaurant Info Skeleton */}
        <div className="p-4 pt-3">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0 space-y-2">
              <Skeleton className="h-5 w-3/4" />
              <div className="flex items-center gap-3">
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
            <Skeleton className="w-8 h-8 rounded-full ml-2" />
          </div>
        </div>
      </CardHeader>
    </Card>
  );
}
