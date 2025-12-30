import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Star, Clock, Trash2, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { useCart } from '@/contexts/CartContext';
import { restaurants, getRestaurantImage } from '@/data/restaurants';
import { toast } from 'sonner';

export function FavoritesScreen() {
  const { user } = useAuth();
  const { favorites, toggleRestaurantFavorite, toggleItemFavorite } = useFavorites();
  const { addItem } = useCart();
  const navigate = useNavigate();

  const favoriteRestaurants = favorites.filter(f => f.item_id === null);
  const favoriteItems = favorites.filter(f => f.item_id !== null);

  if (!user) {
    return (
      <div className="pb-20 p-4 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-24 h-24 mb-6 rounded-full bg-muted flex items-center justify-center">
          <Heart className="w-12 h-12 text-muted-foreground" />
        </div>
        <h2 className="text-xl font-bold text-foreground mb-2">Your Favorites</h2>
        <p className="text-sm text-muted-foreground text-center mb-6 max-w-xs">
          Sign in to save your favorite restaurants and dishes for quick access
        </p>
        <Button onClick={() => navigate('/auth')} size="lg">
          Sign In to Continue
        </Button>
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="pb-20 p-4 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-24 h-24 mb-6 rounded-full bg-primary/10 flex items-center justify-center">
          <Heart className="w-12 h-12 text-primary" />
        </div>
        <h2 className="text-xl font-bold text-foreground mb-2">No Favorites Yet</h2>
        <p className="text-sm text-muted-foreground text-center max-w-xs">
          Start exploring and tap the heart icon on restaurants or items you love!
        </p>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="p-4 pb-2">
        <div className="flex items-center gap-2">
          <Heart className="w-6 h-6 text-primary fill-primary" />
          <h1 className="text-xl font-bold text-foreground">Your Favorites</h1>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          {favorites.length} saved item{favorites.length !== 1 ? 's' : ''}
        </p>
      </div>

      <Tabs defaultValue="restaurants" className="w-full">
        <div className="px-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="restaurants" className="gap-2">
              🏪 Restaurants ({favoriteRestaurants.length})
            </TabsTrigger>
            <TabsTrigger value="items" className="gap-2">
              🍽️ Items ({favoriteItems.length})
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="restaurants" className="p-4 space-y-3">
          {favoriteRestaurants.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No favorite restaurants yet</p>
            </div>
          ) : (
            favoriteRestaurants.map(fav => {
              const restaurant = restaurants.find(r => r.id === fav.restaurant_id);
              if (!restaurant) return null;

              const imageUrl = restaurant.image || getRestaurantImage(restaurant.id);
              const rating = restaurant.rating || 4.2;
              const deliveryTime = restaurant.deliveryTime || "20-35 min";

              return (
                <Card key={fav.id} className="overflow-hidden">
                  <div className="flex">
                    <div className="w-24 h-24 flex-shrink-0">
                      <img
                        src={imageUrl}
                        alt={restaurant.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop';
                        }}
                      />
                    </div>
                    <CardContent className="flex-1 p-3 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between">
                          <h3 className="font-semibold text-foreground text-sm line-clamp-1">
                            {restaurant.name}
                          </h3>
                          <button
                            onClick={() => toggleRestaurantFavorite(restaurant.id)}
                            className="text-primary ml-2"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <Badge variant="secondary" className="text-[10px] mt-1">
                          {restaurant.emoji} {restaurant.category}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                          {rating.toFixed(1)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {deliveryTime}
                        </span>
                        <span>{restaurant.items.length} items</span>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              );
            })
          )}
        </TabsContent>

        <TabsContent value="items" className="p-4 space-y-3">
          {favoriteItems.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <p>No favorite items yet</p>
            </div>
          ) : (
            favoriteItems.map(fav => {
              const restaurant = restaurants.find(r => r.id === fav.restaurant_id);
              const item = restaurant?.items.find(i => i.id === fav.item_id);
              if (!restaurant || !item) return null;

              return (
                <Card key={fav.id} className="overflow-hidden">
                  <CardContent className="p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          {item.isVeg ? (
                            <div className="w-4 h-4 border-2 border-green-600 rounded-sm flex items-center justify-center flex-shrink-0">
                              <div className="w-2 h-2 bg-green-600 rounded-full" />
                            </div>
                          ) : (
                            <div className="w-4 h-4 border-2 border-red-500 rounded-sm flex items-center justify-center flex-shrink-0">
                              <div className="w-2 h-2 bg-red-500 rounded-full" />
                            </div>
                          )}
                          <h4 className="font-medium text-foreground text-sm truncate">
                            {item.name}
                          </h4>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                          <span>{restaurant.emoji}</span>
                          <span>{restaurant.name}</span>
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <p className="text-sm font-bold text-primary">₹{item.price}</p>
                          {item.calories && (
                            <span className="text-[10px] text-muted-foreground">
                              🔥 {item.calories}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={() => toggleItemFavorite(restaurant.id, item.id)}
                          className="text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <Button
                          size="sm"
                          className="text-xs h-7 px-2"
                          onClick={() => {
                            addItem(item, restaurant);
                            toast.success(`${item.name} added to cart!`);
                          }}
                        >
                          Add
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}