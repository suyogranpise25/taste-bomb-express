import { useState } from 'react';
import { Search as SearchIcon, Leaf, Drumstick } from 'lucide-react';
import { restaurants, MenuItem, Restaurant } from '@/data/restaurants';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

export function SearchScreen() {
  const [query, setQuery] = useState('');
  const { addItem, items } = useCart();

  const allItems: { item: MenuItem; restaurant: Restaurant }[] = restaurants.flatMap(
    (restaurant) => restaurant.items.map((item) => ({ item, restaurant }))
  );

  const filteredItems = query.length > 0
    ? allItems.filter(({ item, restaurant }) =>
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        restaurant.name.toLowerCase().includes(query.toLowerCase()) ||
        restaurant.category.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const getItemQuantity = (itemId: string) => {
    return items.find(i => i.item.id === itemId)?.quantity || 0;
  };

  const handleAddItem = (item: MenuItem, restaurant: Restaurant) => {
    addItem(item, restaurant);
    toast.success(`${item.name} added!`, { duration: 1500 });
  };

  return (
    <div className="pb-20">
      <div className="sticky top-[56px] z-30 bg-background p-4 border-b border-border">
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search momos, biryani, burger..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="p-4">
        {query.length === 0 ? (
          <div className="text-center py-12">
            <SearchIcon className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="font-semibold text-foreground">Search for food</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Type to find your favorite dishes
            </p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No items found for "{query}"</p>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground mb-4">
              {filteredItems.length} item{filteredItems.length > 1 ? 's' : ''} found
            </p>
            {filteredItems.map(({ item, restaurant }) => {
              const quantity = getItemQuantity(item.id);
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-3 p-3 bg-card rounded-lg border border-border"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      {item.isVeg ? (
                        <Leaf className="w-4 h-4 text-green-600 flex-shrink-0" />
                      ) : (
                        <Drumstick className="w-4 h-4 text-red-500 flex-shrink-0" />
                      )}
                      <h4 className="font-medium text-sm truncate">{item.name}</h4>
                    </div>
                    <p className="text-xs text-muted-foreground">{restaurant.name}</p>
                    <p className="text-sm font-bold text-primary mt-1">₹{item.price}</p>
                  </div>
                  <Button
                    size="sm"
                    variant={quantity > 0 ? 'secondary' : 'default'}
                    onClick={() => handleAddItem(item, restaurant)}
                  >
                    {quantity > 0 ? `${quantity} added` : 'Add'}
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
