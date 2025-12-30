import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

export interface Review {
  id: string;
  user_id: string;
  restaurant_id: string;
  rating: number;
  review_text: string | null;
  created_at: string;
  updated_at: string;
  user_name?: string;
}

export function useReviews(restaurantId: string) {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [userReview, setUserReview] = useState<Review | null>(null);

  const fetchReviews = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('restaurant_id', restaurantId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching reviews:', error);
    } else {
      // Fetch user names for reviews
      const reviewsWithNames = await Promise.all(
        (data || []).map(async (review) => {
          const { data: profile } = await supabase
            .from('profiles')
            .select('full_name')
            .eq('id', review.user_id)
            .maybeSingle();
          
          return {
            ...review,
            user_name: profile?.full_name || 'Anonymous'
          };
        })
      );
      
      setReviews(reviewsWithNames);
      
      // Find user's review
      if (user) {
        const found = reviewsWithNames.find(r => r.user_id === user.id);
        setUserReview(found || null);
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchReviews();
  }, [restaurantId, user?.id]);

  const submitReview = async (rating: number, reviewText: string) => {
    if (!user) {
      toast({
        title: "Please sign in",
        description: "You need to be signed in to leave a review",
        variant: "destructive"
      });
      return false;
    }

    const { error } = await supabase
      .from('reviews')
      .insert({
        user_id: user.id,
        restaurant_id: restaurantId,
        rating,
        review_text: reviewText || null
      });

    if (error) {
      toast({
        title: "Error",
        description: "Failed to submit review. You may have already reviewed this restaurant.",
        variant: "destructive"
      });
      return false;
    }

    toast({
      title: "Review submitted!",
      description: "Thank you for your feedback"
    });
    
    fetchReviews();
    return true;
  };

  const updateReview = async (reviewId: string, rating: number, reviewText: string) => {
    const { error } = await supabase
      .from('reviews')
      .update({ rating, review_text: reviewText || null })
      .eq('id', reviewId);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update review",
        variant: "destructive"
      });
      return false;
    }

    toast({
      title: "Review updated!",
      description: "Your review has been updated"
    });
    
    fetchReviews();
    return true;
  };

  const deleteReview = async (reviewId: string) => {
    const { error } = await supabase
      .from('reviews')
      .delete()
      .eq('id', reviewId);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete review",
        variant: "destructive"
      });
      return false;
    }

    toast({
      title: "Review deleted",
      description: "Your review has been removed"
    });
    
    fetchReviews();
    return true;
  };

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  return {
    reviews,
    loading,
    userReview,
    averageRating,
    reviewCount: reviews.length,
    submitReview,
    updateReview,
    deleteReview,
    refetch: fetchReviews
  };
}
