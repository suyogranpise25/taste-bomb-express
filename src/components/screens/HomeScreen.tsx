import { useState, useCallback } from 'react';
import { Search, ArrowUpDown, Star, Clock, RefreshCw } from 'lucide-react';
import { restaurants, categoryIcons } from '@/data/restaurants';
import { RestaurantCard } from '@/components/RestaurantCard';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { usePullToRefresh } from '@/hooks/usePullToRefresh';
import heroImage from '@/assets/hero-food.jpg';

const categories = ['All', ...new Set(restaurants.map(r => r.category))];

const getCategoryCount = (category: string) => {
  if (category === 'All') return restaurants.length;
  return restaurants.filter(r => r.category === category).length;
};

type SortOption = 'default' | 'rating' | 'delivery';

interface HomeScreenProps {
  onSearchClick?: () => void;
}

export function HomeScreen({ onSearchClick }: HomeScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const handleRefresh = useCallback(async () => {
    // Simulate refresh delay
    await new Promise(resolve => setTimeout(resolve, 1000));
  }, []);

  const { containerRef, isRefreshing, pullDistance, pullProgress } = usePullToRefresh({
    onRefresh: handleRefresh,
  });

  const filteredRestaurants = selectedCategory === 'All'
    ? restaurants
    : restaurants.filter(r => r.category === selectedCategory);

  const sortedRestaurants = [...filteredRestaurants].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return (b.rating || 0) - (a.rating || 0);
      case 'delivery':
        return parseInt(a.deliveryTime || '0') - parseInt(b.deliveryTime || '0');
      default:
        return 0;
    }
  });

  return (
    <div ref={containerRef} className="pb-20 relative">
      {/* Pull to refresh indicator */}
      <div 
        className="absolute left-0 right-0 flex justify-center items-center transition-all duration-200 z-50 overflow-hidden"
        style={{ 
          height: pullDistance,
          top: 0,
        }}
      >
        <div 
          className={`flex items-center gap-2 text-muted-foreground ${isRefreshing ? 'animate-pulse' : ''}`}
          style={{ 
            opacity: pullProgress,
            transform: `scale(${0.5 + pullProgress * 0.5})`,
          }}
        >
          <RefreshCw 
            className={`w-5 h-5 ${isRefreshing ? 'animate-spin' : ''}`}
            style={{ 
              transform: isRefreshing ? undefined : `rotate(${pullProgress * 360}deg)`,
            }}
          />
          <span className="text-sm font-medium">
            {isRefreshing ? 'Refreshing...' : pullProgress >= 1 ? 'Release to refresh' : 'Pull to refresh'}
          </span>
        </div>
      </div>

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

      {/* Results Count & Sort */}
      <div className="px-4 py-2 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {sortedRestaurants.length} restaurant{sortedRestaurants.length !== 1 ? 's' : ''} found
        </span>
        <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
          <SelectTrigger className="w-auto h-8 gap-1.5 text-xs border-none bg-muted/40 hover:bg-muted/60">
            <ArrowUpDown className="w-3.5 h-3.5" />
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent align="end">
            <SelectItem value="default">
              <span className="flex items-center gap-2">Default</span>
            </SelectItem>
            <SelectItem value="rating">
              <span className="flex items-center gap-2">
                <Star className="w-3.5 h-3.5" /> Top Rated
              </span>
            </SelectItem>
            <SelectItem value="delivery">
              <span className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" /> Fastest Delivery
              </span>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Restaurant List */}
      <div className="px-4 pb-4 space-y-4">
        {sortedRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
}
