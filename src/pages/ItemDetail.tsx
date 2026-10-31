import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Minus, Plus, ShoppingCart } from 'lucide-react';
import { restaurants } from '@/data/restaurants';
import { useCart } from '@/contexts/CartContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { CartSheet } from '@/components/CartSheet';

export default function ItemDetail() {
  const { restaurantId, itemId } = useParams<{ restaurantId: string; itemId: string }>();
  const navigate = useNavigate();
  const { addItem, items, totalItems } = useCart();
  const { isItemFavorite, toggleItemFavorite } = useFavorites();
  const [quantity, setQuantity] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);

  const restaurant = restaurants.find(r => r.id === restaurantId);
  const item = restaurant?.items.find(i => i.id === itemId);

  if (!restaurant || !item) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Item not found</h1>
          <Button onClick={() => navigate('/')} className="mt-4">Go Home</Button>
        </div>
      </div>
    );
  }

  const isInCart = items.some(i => i.item.id === item.id);
  const cartQuantity = items.find(i => i.item.id === item.id)?.quantity || 0;
  const isFavorite = isItemFavorite(restaurant.id, item.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(item, restaurant);
    }
    toast.success(`${quantity}x ${item.name} added to cart!`, {
      duration: 2000,
      action: {
        label: 'View Cart',
        onClick: () => setCartOpen(true),
      },
    });
  };

  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto pb-24">
      {/* Header with item image */}
      <div className="relative h-72">
        {item.image ? (
          <img
            src={item.image.replace('w=300&h=200', 'w=600&h=400')}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
            <span className="text-6xl">{restaurant.emoji}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        
        {/* Back button */}
        <button
          onClick={() => navigate(`/restaurant/${restaurant.id}`)}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Cart button */}
        {totalItems > 0 && (
          <button
            onClick={() => setCartOpen(true)}
            className="absolute top-4 right-14 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-background text-primary text-xs font-bold rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          </button>
        )}

        {/* Favorite button */}
        <button
          onClick={() => toggleItemFavorite(restaurant.id, item.id)}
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

      {/* Item details */}
      <div className="px-4 -mt-6 relative z-10">
        <div className="bg-card rounded-2xl p-5 shadow-lg border border-border">
          {/* Veg/Non-veg indicator */}
          <div className="flex items-center gap-2 mb-3">
            {item.isVeg ? (
              <div className="w-5 h-5 border-2 border-green-600 rounded-sm flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-green-600 rounded-full" />
              </div>
            ) : (
              <div className="w-5 h-5 border-2 border-red-500 rounded-sm flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-red-500 rounded-full" />
              </div>
            )}
            <Badge variant="secondary" className="text-xs">
              {item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
            </Badge>
          </div>

          <h1 className="text-2xl font-bold text-foreground">{item.name}</h1>
          
          <p className="text-muted-foreground mt-2">{item.description}</p>

          {item.calories && (
            <div className="flex items-center gap-2 mt-3">
              <span className="text-lg">🔥</span>
              <span className="text-sm text-muted-foreground">{item.calories}</span>
            </div>
          )}

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <div>
              <span className="text-sm text-muted-foreground">Price</span>
              <p className="text-2xl font-bold text-primary">₹{item.price}</p>
            </div>
            {isInCart && (
              <Badge className="bg-primary/10 text-primary">
                {cartQuantity} in cart
              </Badge>
            )}
          </div>
        </div>

        {/* Restaurant info */}
        <div 
          className="mt-4 p-4 bg-muted/30 rounded-xl flex items-center gap-3 cursor-pointer"
          onClick={() => navigate(`/restaurant/${restaurant.id}`)}
        >
          <span className="text-3xl">{restaurant.emoji}</span>
          <div className="flex-1">
            <h3 className="font-medium text-foreground">{restaurant.name}</h3>
            <p className="text-sm text-muted-foreground">{restaurant.category}</p>
          </div>
          <ArrowLeft className="w-5 h-5 rotate-180 text-muted-foreground" />
        </div>
      </div>

      {/* Bottom bar - Add to cart */}
      <div className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-card border-t border-border p-4">
        <div className="flex items-center gap-4">
          {/* Quantity selector */}
          <div className="flex items-center gap-3 bg-muted rounded-full p-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-full"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="w-6 text-center font-semibold">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-full"
              onClick={() => setQuantity(quantity + 1)}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {/* Add to cart button */}
          <Button
            className="flex-1 h-12 text-base font-semibold gap-2 bg-gradient-to-r from-primary to-primary-glow shadow-md shadow-primary/25"

            onClick={handleAddToCart}
          >
            <ShoppingCart className="w-5 h-5" />
            Add to Cart • ₹{item.price * quantity}
          </Button>
        </div>
      </div>
      
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </div>
  );
}
