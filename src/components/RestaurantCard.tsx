import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Clock, Heart, ChevronRight } from 'lucide-react';
import { Restaurant, getRestaurantImage } from '@/data/restaurants';
import { useFavorites } from '@/contexts/FavoritesContext';
import { Card, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  const { isRestaurantFavorite, toggleRestaurantFavorite } = useFavorites();
  const { ref, isVisible } = useScrollAnimation();

  const imageUrl = restaurant.image || getRestaurantImage(restaurant.id);
  const rating = restaurant.rating || (3.5 + Math.random() * 1.5);
  const deliveryTime = restaurant.deliveryTime || `${15 + Math.floor(Math.random() * 20)}-${30 + Math.floor(Math.random() * 15)} min`;
  const isFavorite = isRestaurantFavorite(restaurant.id);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-500 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      )}
    >
    <Card 
      className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 cursor-pointer active:scale-[0.98] border-border/60 bg-card"
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
    >
      <CardHeader className="p-0">
        {/* Restaurant Image */}
        <div className="relative h-36 overflow-hidden">
          {!imageError ? (
            <img
              src={imageUrl}
              alt={restaurant.name}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent flex items-center justify-center">
              <span className="text-5xl">{restaurant.emoji}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          
          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleRestaurantFavorite(restaurant.id);
            }}
            className={cn(
              "absolute top-2.5 left-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm",
              isFavorite 
                ? "bg-primary text-primary-foreground scale-110" 
                : "bg-card/80 backdrop-blur-md text-muted-foreground hover:text-primary hover:scale-110"
            )}
          >
            <Heart className={cn("w-4 h-4 transition-all", isFavorite && "fill-current")} />
          </button>
          
          {/* Rating Badge */}
          <div className="absolute top-2.5 right-2.5 bg-card/90 backdrop-blur-md rounded-full px-2.5 py-1 flex items-center gap-1 shadow-sm">
            <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
            <span className="text-xs font-bold">{rating.toFixed(1)}</span>
          </div>
          
          {/* Category Badge */}
          <div className="absolute bottom-2.5 left-2.5">
            <Badge variant="secondary" className="bg-card/90 backdrop-blur-md text-xs font-medium shadow-sm border-0">
              {restaurant.emoji} {restaurant.category}
            </Badge>
          </div>
        </div>

        {/* Restaurant Info */}
        <div className="p-4 pt-3">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-foreground text-base truncate">{restaurant.name}</h3>
              <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-primary/70" />
                  {deliveryTime}
                </span>
                <span className="text-border">•</span>
                <span>{restaurant.items.length} items</span>
              </div>
            </div>
            <div className="flex items-center gap-2 ml-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-br from-primary to-primary-glow text-primary-foreground shadow-sm shadow-primary/25">
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
    </Card>
    </div>
  );
}
