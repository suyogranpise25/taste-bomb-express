import { useState } from 'react';
import { Search } from 'lucide-react';
import { restaurants, categoryIcons } from '@/data/restaurants';
import { RestaurantCard } from '@/components/RestaurantCard';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import heroImage from '@/assets/hero-food.jpg';

const categories = ['All', ...new Set(restaurants.map(r => r.category))];

const getCategoryCount = (category: string) => {
  if (category === 'All') return restaurants.length;
  return restaurants.filter(r => r.category === category).length;
};

interface HomeScreenProps {
  onSearchClick?: () => void;
}

export function HomeScreen({ onSearchClick }: HomeScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredRestaurants = selectedCategory === 'All'
    ? restaurants
    : restaurants.filter(r => r.category === selectedCategory);

  return (
    <div className="pb-20">
      {/* Hero Banner */}
      <div className="relative h-44 overflow-hidden">
        <img 
          src={heroImage} 
          alt="Delicious food from Taste Bomb"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h2 className="text-2xl font-bold text-foreground">
            What's your craving? 🔥
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Choose from {restaurants.length}+ restaurants near you
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-3" onClick={onSearchClick}>
        <div className="relative cursor-pointer">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search restaurants & dishes..."
            className="pl-10 h-11 bg-muted/50 border-border cursor-pointer rounded-xl"
            readOnly
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="sticky top-[56px] z-30 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-2 p-3 w-max">
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              const icon = category === 'All' ? '🍽️' : (categoryIcons[category] || '🍴');
              
              return (
                <button
                  key={category}
                  className={`
                    relative flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium
                    whitespace-nowrap transition-all duration-200 shrink-0
                    ${isSelected 
                      ? 'bg-primary text-primary-foreground shadow-md' 
                      : 'bg-muted/40 text-muted-foreground hover:bg-muted/60'
                    }
                  `}
                  onClick={() => setSelectedCategory(category)}
                >
                  <span className="text-lg">{icon}</span>
                  <span>{category}</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${isSelected ? 'bg-primary-foreground/20' : 'bg-muted'}`}>
                    {getCategoryCount(category)}
                  </span>
                  {/* Underline animation */}
                  <span 
                    className={`
                      absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-primary-foreground rounded-full
                      transition-all duration-300 ease-out
                      ${isSelected ? 'w-1/2 opacity-100' : 'w-0 opacity-0'}
                    `}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="px-4 py-2 text-xs text-muted-foreground">
        {filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? 's' : ''} found
      </div>

      {/* Restaurant List */}
      <div className="px-4 pb-4 space-y-4">
        {filteredRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
}