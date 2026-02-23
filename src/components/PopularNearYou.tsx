import { useNavigate } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';
import { restaurants, getRestaurantImage } from '@/data/restaurants';
import { useState } from 'react';

const popularRestaurants = [...restaurants]
  .sort((a, b) => (b.rating || 0) - (a.rating || 0))
  .slice(0, 8);

export function PopularNearYou() {
  const navigate = useNavigate();

  return (
    <div className="py-3">
      <div className="px-4 flex items-center justify-between mb-2.5">
        <div>
          <h3 className="text-lg font-bold text-foreground">Popular Near You 🔥</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Most ordered this week</p>
        </div>
      </div>
      <div className="overflow-x-auto scrollbar-hide scroll-snap-x">
        <div className="flex gap-3 px-4 w-max">
          {popularRestaurants.map((restaurant) => (
            <PopularCard
              key={restaurant.id}
              restaurant={restaurant}
              onClick={() => navigate(`/restaurant/${restaurant.id}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function PopularCard({
  restaurant,
  onClick,
}: {
  restaurant: (typeof restaurants)[0];
  onClick: () => void;
}) {
  const [imgError, setImgError] = useState(false);
  const image = restaurant.image || getRestaurantImage(restaurant.id);
  const rating = restaurant.rating || 4.0;
  const deliveryTime =
    restaurant.deliveryTime || `${20 + Math.floor(Math.random() * 15)} min`;

  return (
    <button
      onClick={onClick}
      className="snap-start shrink-0 w-36 rounded-2xl overflow-hidden bg-card border border-border/50 text-left transition-all duration-300 hover:shadow-md active:scale-[0.97]"
    >
      <div className="relative h-24 overflow-hidden">
        {!imgError ? (
          <img
            src={image}
            alt={restaurant.name}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full bg-primary/10 flex items-center justify-center">
            <span className="text-3xl">{restaurant.emoji}</span>
          </div>
        )}
        <div className="absolute top-1.5 right-1.5 bg-card/90 backdrop-blur-sm rounded-full px-1.5 py-0.5 flex items-center gap-0.5">
          <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
          <span className="text-[10px] font-bold">{rating.toFixed(1)}</span>
        </div>
      </div>
      <div className="p-2.5">
        <p className="text-sm font-semibold text-foreground truncate">{restaurant.name}</p>
        <div className="flex items-center gap-1 mt-1 text-[11px] text-muted-foreground">
          <Clock className="w-3 h-3 text-primary/70" />
          <span>{deliveryTime}</span>
        </div>
      </div>
    </button>
  );
}
