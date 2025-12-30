import { useState } from 'react';
import { Star, Pencil, Trash2, User } from 'lucide-react';
import { Review } from '@/hooks/useReviews';
import { useAuth } from '@/contexts/AuthContext';
import { ReviewForm } from '@/components/ReviewForm';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface ReviewListProps {
  reviews: Review[];
  onUpdate: (reviewId: string, rating: number, reviewText: string) => Promise<boolean>;
  onDelete: (reviewId: string) => Promise<boolean>;
}

export function ReviewList({ reviews, onUpdate, onDelete }: ReviewListProps) {
  const { user } = useAuth();
  const [editingId, setEditingId] = useState<string | null>(null);

  if (reviews.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>No reviews yet. Be the first to review!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => {
        const isOwner = user?.id === review.user_id;
        const isEditing = editingId === review.id;

        if (isEditing) {
          return (
            <div key={review.id} className="bg-card rounded-xl p-4 border border-border">
              <ReviewForm
                onSubmit={async (rating, text) => {
                  const success = await onUpdate(review.id, rating, text);
                  if (success) setEditingId(null);
                  return success;
                }}
                initialRating={review.rating}
                initialText={review.review_text || ''}
                isEdit
                onCancel={() => setEditingId(null)}
              />
            </div>
          );
        }

        return (
          <div key={review.id} className="bg-card rounded-xl p-4 border border-border">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <User className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{review.user_name}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={cn(
                          "w-3.5 h-3.5",
                          star <= review.rating
                            ? "fill-yellow-500 text-yellow-500"
                            : "text-muted-foreground"
                        )}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {isOwner && (
                <div className="flex gap-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8"
                    onClick={() => setEditingId(review.id)}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete review?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => onDelete(review.id)}>
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              )}
            </div>

            {review.review_text && (
              <p className="mt-3 text-sm text-muted-foreground">
                {review.review_text}
              </p>
            )}

            <p className="mt-2 text-xs text-muted-foreground">
              {new Date(review.created_at).toLocaleDateString()}
            </p>
          </div>
        );
      })}
    </div>
  );
}
