import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Clock, Heart, MapPin } from 'lucide-react';
import { restaurants } from '@/data/restaurants';
import { useFavorites } from '@/contexts/FavoritesContext';
import { useReviews } from '@/hooks/useReviews';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { FloatingCartButton } from '@/components/FloatingCartButton';
import { CartSheet } from '@/components/CartSheet';
import { RestaurantReviews } from '@/components/RestaurantReviews';
export default function RestaurantDetail() {
  const { restaurantId } = useParams<{ restaurantId: string }>();
  const navigate = useNavigate();
  const { isRestaurantFavorite, toggleRestaurantFavorite } = useFavorites();
  const [cartOpen, setCartOpen] = useState(false);
  const restaurant = restaurants.find(r => r.id === restaurantId);

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Restaurant not found</h1>
          <Button onClick={() => navigate('/')} className="mt-4">Go Home</Button>
        </div>
      </div>
    );
  }

  const isFavorite = isRestaurantFavorite(restaurant.id);
  const { averageRating, reviewCount } = useReviews(restaurant.id);
  const rating = reviewCount > 0 ? averageRating : (restaurant.rating || 4.5);
  const deliveryTime = restaurant.deliveryTime || "20-30 min";
  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto">
      {/* Header with restaurant image */}
      <div className="relative h-56">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        {/* Back button */}
        <button
          onClick={() => navigate('/')}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Favorite button */}
        <button
          onClick={() => toggleRestaurantFavorite(restaurant.id)}
          className={cn(
            "absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all",
            isFavorite 
              ? "bg-primary text-primary-foreground" 
              : "bg-background/90 backdrop-blur-sm text-muted-foreground"
          )}
        >
          <Heart className={cn("w-5 h-5", isFavorite && "fill-current")} />
        </button>
      </div>

      {/* Restaurant info */}
      <div className="px-4 -mt-8 relative z-10">
        <div className="bg-card rounded-2xl p-4 shadow-lg border border-border">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">{restaurant.name}</h1>
              <Badge variant="secondary" className="mt-2">
                {restaurant.emoji} {restaurant.category}
              </Badge>
            </div>
            <span className="text-4xl">{restaurant.emoji}</span>
          </div>
          
          <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              <span className="font-semibold text-foreground">{rating.toFixed(1)}</span>
              {reviewCount > 0 && <span className="text-muted-foreground">({reviewCount})</span>}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {deliveryTime}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              1.2 km
            </span>
          </div>
        </div>
      </div>

      {/* Menu items */}
      <div className="px-4 py-6">
        <h2 className="text-lg font-bold text-foreground mb-4">
          Menu ({restaurant.items.length} items)
        </h2>
        
        <div className="grid grid-cols-2 gap-4">
          {restaurant.items.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/restaurant/${restaurant.id}/item/${item.id}`)}
              className="bg-card rounded-xl overflow-hidden border border-border cursor-pointer transition-all hover:shadow-lg hover:shadow-primary/10 hover:scale-[1.02] active:scale-[0.98]"

            >
              {item.image && (
                <div className="h-28 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-3">
                <div className="flex items-center gap-1.5 mb-1">
                  {item.isVeg ? (
                    <div className="w-3.5 h-3.5 border-2 border-green-600 rounded-sm flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-green-600 rounded-full" />
                    </div>
                  ) : (
                    <div className="w-3.5 h-3.5 border-2 border-red-500 rounded-sm flex items-center justify-center">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                    </div>
                  )}
                  <span className="text-[10px] text-muted-foreground">
                    {item.isVeg ? 'VEG' : 'NON-VEG'}
                  </span>
                </div>
                <h3 className="font-medium text-foreground text-sm line-clamp-2">
                  {item.name}
                </h3>
                <p className="text-primary font-bold text-sm mt-2">₹{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="px-4 pb-32">
        <h2 className="text-lg font-bold text-foreground mb-4">
          Ratings & Reviews
        </h2>
        <RestaurantReviews restaurantId={restaurant.id} />
      </div>
      
      <FloatingCartButton onClick={() => setCartOpen(true)} />
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </div>
  );
}
