import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Clock, Heart, ChevronRight } from 'lucide-react';
import { Restaurant, getRestaurantImage } from '@/data/restaurants';
import { useFavorites } from '@/contexts/FavoritesContext';
import { Card, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);
  const { isRestaurantFavorite, toggleRestaurantFavorite } = useFavorites();

  const imageUrl = restaurant.image || getRestaurantImage(restaurant.id);
  const rating = restaurant.rating || (3.5 + Math.random() * 1.5);
  const deliveryTime = restaurant.deliveryTime || `${15 + Math.floor(Math.random() * 20)}-${30 + Math.floor(Math.random() * 15)} min`;
  const isFavorite = isRestaurantFavorite(restaurant.id);

  return (
    <Card 
      className="overflow-hidden transition-all duration-300 hover:shadow-lg cursor-pointer active:scale-[0.98]"
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
    >
      <CardHeader className="p-0">
        {/* Restaurant Image */}
        <div className="relative h-32 overflow-hidden">
          {!imageError ? (
            <img
              src={imageUrl}
              alt={restaurant.name}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <span className="text-5xl">{restaurant.emoji}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          
          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleRestaurantFavorite(restaurant.id);
            }}
            className={cn(
              "absolute top-2 left-2 w-8 h-8 rounded-full flex items-center justify-center transition-all",
              isFavorite 
                ? "bg-primary text-primary-foreground" 
                : "bg-background/80 backdrop-blur-sm text-muted-foreground hover:text-primary"
            )}
          >
            <Heart className={cn("w-4 h-4", isFavorite && "fill-current")} />
          </button>
          
          {/* Rating Badge */}
          <div className="absolute top-2 right-2 bg-background/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
            <span className="text-xs font-semibold">{rating.toFixed(1)}</span>
          </div>
          
          {/* Category Badge */}
          <div className="absolute bottom-2 left-2">
            <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm text-xs">
              {restaurant.emoji} {restaurant.category}
            </Badge>
          </div>
        </div>

        {/* Restaurant Info */}
        <div className="p-4 pt-3">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-foreground text-lg truncate">{restaurant.name}</h3>
              <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {deliveryTime}
                </span>
                <span className="text-muted-foreground/50">•</span>
                <span>{restaurant.items.length} items</span>
              </div>
            </div>
            <div className="flex items-center gap-2 ml-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-muted">
                <ChevronRight className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
}
