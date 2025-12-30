import { useState } from 'react';
import { restaurants } from '@/data/restaurants';
import { RestaurantCard } from '@/components/RestaurantCard';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import heroImage from '@/assets/hero-food.jpg';

const categories = ['All', ...new Set(restaurants.map(r => r.category))];

export function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredRestaurants = selectedCategory === 'All'
    ? restaurants
    : restaurants.filter(r => r.category === selectedCategory);

  return (
    <div className="pb-20">
      {/* Hero Banner */}
      <div className="relative h-40 overflow-hidden">
        <img 
          src={heroImage} 
          alt="Delicious food from Taste Bomb"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h2 className="text-xl font-bold text-foreground">
            What's your craving? 🔥
          </h2>
          <p className="text-sm text-muted-foreground">
            Choose from 10+ restaurants near you
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="sticky top-[56px] z-30 bg-background/95 backdrop-blur-sm border-b border-border">
        <ScrollArea className="w-full">
          <div className="flex gap-2 p-3">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                className="cursor-pointer whitespace-nowrap transition-all hover:scale-105"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Restaurant List */}
      <div className="p-4 space-y-4">
        {filteredRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
}
