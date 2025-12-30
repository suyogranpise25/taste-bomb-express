import { useState } from 'react';
import { ChevronDown, Star, Clock, Heart, X } from 'lucide-react';
import { Restaurant, MenuItem, getRestaurantImage } from '@/data/restaurants';
import { useCart } from '@/contexts/CartContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [previewImage, setPreviewImage] = useState<{ url: string; name: string } | null>(null);
  const { addItem, items } = useCart();
  const { isRestaurantFavorite, isItemFavorite, toggleRestaurantFavorite, toggleItemFavorite } = useFavorites();

  const getItemQuantity = (itemId: string) => {
    return items.find(i => i.item.id === itemId)?.quantity || 0;
  };

  const handleAddItem = (item: MenuItem) => {
    addItem(item, restaurant);
    toast.success(`${item.name} added to cart!`, {
      duration: 1500,
      position: 'top-center',
    });
  };

  const handleImageClick = (e: React.MouseEvent, imageUrl: string, itemName: string) => {
    e.stopPropagation();
    setPreviewImage({ url: imageUrl, name: itemName });
  };

  const imageUrl = restaurant.image || getRestaurantImage(restaurant.id);
  const rating = restaurant.rating || (3.5 + Math.random() * 1.5);
  const deliveryTime = restaurant.deliveryTime || `${15 + Math.floor(Math.random() * 20)}-${30 + Math.floor(Math.random() * 15)} min`;
  const isFavorite = isRestaurantFavorite(restaurant.id);

  return (
    <>
      <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
        <CardHeader 
          className="cursor-pointer p-0"
          onClick={() => setIsExpanded(!isExpanded)}
        >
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
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                  isExpanded ? "bg-primary text-primary-foreground rotate-180" : "bg-muted"
                )}>
                  <ChevronDown className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        
        <div className={cn(
          "overflow-hidden transition-all duration-300",
          isExpanded ? "max-h-[2000px]" : "max-h-0"
        )}>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {restaurant.items.map((item) => {
                const quantity = getItemQuantity(item.id);
                const isItemFav = isItemFavorite(restaurant.id, item.id);
                
                return (
                  <div 
                    key={item.id} 
                    className="p-4 flex items-start justify-between gap-3 hover:bg-muted/30 transition-colors"
                  >
                    {/* Food Image - Larger with hover zoom */}
                    {item.image && (
                      <div 
                        className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer shadow-md group"
                        onClick={(e) => handleImageClick(e, item.image!, item.name)}
                      >
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      </div>
                    )}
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
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleItemFavorite(restaurant.id, item.id);
                          }}
                          className={cn(
                            "ml-auto flex-shrink-0 transition-colors",
                            isItemFav ? "text-primary" : "text-muted-foreground/50 hover:text-primary"
                          )}
                        >
                          <Heart className={cn("w-4 h-4", isItemFav && "fill-current")} />
                        </button>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                        {item.description}
                      </p>
                      {item.calories && (
                        <span className="text-[10px] text-muted-foreground/70 mt-1 block">
                          🔥 {item.calories}
                        </span>
                      )}
                      <p className="text-sm font-bold text-primary mt-2">
                        ₹{item.price}
                      </p>
                    </div>
                    
                    <div className="flex-shrink-0">
                      {quantity > 0 ? (
                        <Badge className="bg-primary text-primary-foreground px-3 py-1">
                          {quantity} added
                        </Badge>
                      ) : (
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddItem(item);
                          }}
                          className="text-xs h-8"
                        >
                          Add +
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </div>
      </Card>

      {/* Full-screen Image Preview Modal */}
      <Dialog open={!!previewImage} onOpenChange={() => setPreviewImage(null)}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 border-none bg-transparent shadow-none">
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Close button */}
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-background transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            
            {/* Image */}
            {previewImage && (
              <div className="animate-scale-in">
                <img
                  src={previewImage.url.replace('w=300&h=200', 'w=800&h=600')}
                  alt={previewImage.name}
                  className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
                />
                <p className="text-center mt-4 text-lg font-semibold text-foreground bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full mx-auto w-fit">
                  {previewImage.name}
                </p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
