import { useState } from 'react';
import { ChevronDown, ChevronUp, Leaf, Drumstick } from 'lucide-react';
import { Restaurant, MenuItem } from '@/data/restaurants';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { addItem, items } = useCart();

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

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg">
      <CardHeader 
        className="cursor-pointer p-4"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-2xl">
              {restaurant.emoji}
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{restaurant.name}</h3>
              <Badge variant="secondary" className="text-[10px] mt-1">
                {restaurant.category}
              </Badge>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">
              {restaurant.items.length} items
            </span>
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            )}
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
              return (
                <div 
                  key={item.id} 
                  className="p-4 flex items-start justify-between gap-3 hover:bg-muted/30 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      {item.isVeg ? (
                        <Leaf className="w-4 h-4 text-green-600 flex-shrink-0" />
                      ) : (
                        <Drumstick className="w-4 h-4 text-red-500 flex-shrink-0" />
                      )}
                      <h4 className="font-medium text-foreground text-sm truncate">
                        {item.name}
                      </h4>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {item.description}
                    </p>
                    {item.calories && (
                      <span className="text-[10px] text-muted-foreground mt-1 block">
                        {item.calories}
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
                        onClick={() => handleAddItem(item)}
                        className="text-xs h-8"
                      >
                        Add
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
  );
}
