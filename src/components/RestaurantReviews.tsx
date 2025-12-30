import { Star, MessageSquare } from 'lucide-react';
import { useReviews } from '@/hooks/useReviews';
import { useAuth } from '@/contexts/AuthContext';
import { ReviewForm } from '@/components/ReviewForm';
import { ReviewList } from '@/components/ReviewList';
import { Skeleton } from '@/components/ui/skeleton';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

interface RestaurantReviewsProps {
  restaurantId: string;
}

export function RestaurantReviews({ restaurantId }: RestaurantReviewsProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const {
    reviews,
    loading,
    userReview,
    averageRating,
    reviewCount,
    submitReview,
    updateReview,
    deleteReview
  } = useReviews(restaurantId);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-foreground">
              {reviewCount > 0 ? averageRating.toFixed(1) : '—'}
            </div>
            <div className="flex gap-0.5 mt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-4 h-4 ${
                    star <= Math.round(averageRating)
                      ? 'fill-yellow-500 text-yellow-500'
                      : 'text-muted-foreground'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="flex-1 border-l border-border pl-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MessageSquare className="w-4 h-4" />
              <span className="text-sm">
                {reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Write Review Section */}
      {!userReview && (
        <div className="bg-card rounded-xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-4">Write a Review</h3>
          {user ? (
            <ReviewForm onSubmit={submitReview} />
          ) : (
            <div className="text-center py-4">
              <p className="text-muted-foreground mb-3">Sign in to leave a review</p>
              <Button onClick={() => navigate('/auth')}>Sign In</Button>
            </div>
          )}
        </div>
      )}

      {/* Reviews List */}
      <div>
        <h3 className="font-semibold text-foreground mb-4">All Reviews</h3>
        <ReviewList
          reviews={reviews}
          onUpdate={updateReview}
          onDelete={deleteReview}
        />
      </div>
    </div>
  );
}
