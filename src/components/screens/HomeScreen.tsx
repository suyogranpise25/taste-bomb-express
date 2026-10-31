import { useState, useCallback, useMemo, useEffect } from 'react';
import { Search, ArrowUpDown, Star, Clock, RefreshCw, Leaf } from 'lucide-react';
import { restaurants, categoryIcons, Restaurant } from '@/data/restaurants';
import { RestaurantCard } from '@/components/RestaurantCard';
import { OffersCarousel } from '@/components/OffersCarousel';
import { PopularNearYou } from '@/components/PopularNearYou';
import { RestaurantCardSkeleton } from '@/components/RestaurantCardSkeleton';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { usePullToRefresh } from '@/hooks/usePullToRefresh';
import heroImage from '@/assets/hero-food.jpg';

const categories = ['All', ...new Set(restaurants.map(r => r.category))];

const getCategoryCount = (category: string) => {
  if (category === 'All') return restaurants.length;
  return restaurants.filter(r => r.category === category).length;
};

const getAvgPrice = (restaurant: Restaurant) => {
  if (restaurant.items.length === 0) return 0;
  const total = restaurant.items.reduce((sum, item) => sum + item.price, 0);
  return total / restaurant.items.length;
};

const isVegRestaurant = (restaurant: Restaurant) => {
  return restaurant.items.every(item => item.isVeg);
};

const priceRanges = [
  { label: 'All', value: 'all', min: 0, max: Infinity },
  { label: '₹', value: 'budget', min: 0, max: 80 },
  { label: '₹₹', value: 'mid', min: 80, max: 150 },
  { label: '₹₹₹', value: 'premium', min: 150, max: Infinity },
];

type SortOption = 'default' | 'rating' | 'delivery';
type PriceRange = 'all' | 'budget' | 'mid' | 'premium';

interface HomeScreenProps {
  onSearchClick?: () => void;
}

export function HomeScreen({ onSearchClick }: HomeScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [vegOnly, setVegOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = useCallback(async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
  }, []);

  const { containerRef, isRefreshing, pullDistance, pullProgress } = usePullToRefresh({
    onRefresh: handleRefresh,
  });

  const filteredRestaurants = useMemo(() => {
    let filtered = selectedCategory === 'All'
      ? restaurants
      : restaurants.filter(r => r.category === selectedCategory);

    if (priceRange !== 'all') {
      const range = priceRanges.find(r => r.value === priceRange);
      if (range) {
        filtered = filtered.filter(r => {
          const avgPrice = getAvgPrice(r);
          return avgPrice >= range.min && avgPrice < range.max;
        });
      }
    }

    if (vegOnly) {
      filtered = filtered.filter(isVegRestaurant);
    }

    return filtered;
  }, [selectedCategory, priceRange, vegOnly]);

  const sortedRestaurants = useMemo(() => {
    return [...filteredRestaurants].sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'delivery':
          return parseInt(a.deliveryTime || '0') - parseInt(b.deliveryTime || '0');
        default:
          return 0;
      }
    });
  }, [filteredRestaurants, sortBy]);

  return (
    <div ref={containerRef} className="pb-20 relative">
      {/* Pull to refresh indicator */}
      <div 
        className="absolute left-0 right-0 flex justify-center items-center transition-all duration-200 z-50 overflow-hidden"
        style={{ height: pullDistance, top: 0 }}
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
            style={{ transform: isRefreshing ? undefined : `rotate(${pullProgress * 360}deg)` }}
          />
          <span className="text-sm font-medium">
            {isRefreshing ? 'Refreshing...' : pullProgress >= 1 ? 'Release to refresh' : 'Pull to refresh'}
          </span>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={heroImage} 
          alt="Delicious food from Taste Bomb"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
        <div className="absolute bottom-5 left-4 right-4">
          <h2 className="text-[26px] font-extrabold text-foreground drop-shadow-sm tracking-tight">
            What's your <span className="text-gradient">craving</span>? 🔥

          </h2>
          <p className="text-sm text-muted-foreground mt-1.5">
            Choose from {restaurants.length}+ restaurants near you
          </p>
        </div>
      </div>

      {/* Offers Carousel */}
      <OffersCarousel />

      {/* Popular Near You */}
      <PopularNearYou />

      {/* Search Bar */}
      <div className="px-4 py-3" onClick={onSearchClick}>
        <div className="relative cursor-pointer">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
          <Input 
            placeholder="Search restaurants & dishes..."
            className="pl-10 h-12 bg-card border-border/60 cursor-pointer rounded-full text-sm shadow-md"

            readOnly
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="sticky top-[56px] z-30 bg-background/90 backdrop-blur-xl border-b border-border/50">
        <div className="overflow-x-auto scrollbar-hide scroll-snap-x">
          <div className="flex gap-2 p-3 w-max">
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              const icon = category === 'All' ? '🍽️' : (categoryIcons[category] || '🍴');
              
              return (
                <button
                  key={category}
                  className={`
                    relative flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-medium
                    whitespace-nowrap transition-all duration-300 shrink-0 snap-start
                    ${isSelected 
                      ? 'bg-gradient-to-r from-primary to-primary-glow text-primary-foreground shadow-md shadow-primary/30' 
                      : 'bg-card/80 text-muted-foreground hover:bg-card border border-border/50'
                    }

                  `}
                  onClick={() => setSelectedCategory(category)}
                >
                  <span className="text-lg">{icon}</span>
                  <span>{category}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                    isSelected ? 'bg-primary-foreground/20' : 'bg-muted/30'
                  }`}>
                    {getCategoryCount(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Count, Filters & Sort */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex items-center gap-2.5 px-4 py-2.5 w-max min-w-full">
          <span className="text-xs text-muted-foreground shrink-0 font-medium">
            {sortedRestaurants.length} found
          </span>
          
          {/* Veg Toggle */}
          <div className="flex items-center gap-1.5 shrink-0 bg-card/80 rounded-full px-2.5 py-1.5 border border-border/50">
            <Leaf className={`w-3.5 h-3.5 transition-colors ${vegOnly ? 'text-green-600' : 'text-muted-foreground'}`} />
            <Switch
              checked={vegOnly}
              onCheckedChange={setVegOnly}
              className="data-[state=checked]:bg-green-600 h-5 w-9"
            />
          </div>
          
          {/* Price Range Filter */}
          <div className="flex gap-1 shrink-0">
            {priceRanges.map((range) => (
              <button
                key={range.value}
                onClick={() => setPriceRange(range.value as PriceRange)}
                className={`
                  px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 shrink-0
                  ${priceRange === range.value
                    ? 'bg-gradient-to-r from-primary to-primary-glow text-primary-foreground shadow-sm shadow-primary/25'
                    : 'bg-card/80 text-muted-foreground hover:bg-card border border-border/50'
                  }

                `}
              >
                {range.label}
              </button>
            ))}
          </div>

          <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
            <SelectTrigger className="w-auto h-8 gap-1.5 text-xs border-border/50 bg-card/80 hover:bg-card shrink-0 rounded-full font-medium">
              <ArrowUpDown className="w-3.5 h-3.5" />
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent align="end" className="bg-popover">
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
                  <Clock className="w-3.5 h-3.5" /> Fastest
                </span>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Restaurant List */}
      <div className="px-4 pb-4 space-y-3">
        {isLoading || isRefreshing ? (
          Array.from({ length: 4 }).map((_, i) => (
            <RestaurantCardSkeleton key={i} />
          ))
        ) : sortedRestaurants.length > 0 ? (
          sortedRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))
        ) : (
          <div className="text-center py-16 text-muted-foreground">
            <div className="text-5xl mb-3">🍽️</div>
            <p className="text-lg font-semibold text-foreground">No restaurants found</p>
            <p className="text-sm mt-1">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
