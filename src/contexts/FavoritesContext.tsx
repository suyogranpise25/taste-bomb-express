import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './AuthContext';
import { toast } from 'sonner';

interface Favorite {
  id: string;
  restaurant_id: string;
  item_id: string | null;
}

interface FavoritesContextType {
  favorites: Favorite[];
  loading: boolean;
  isRestaurantFavorite: (restaurantId: string) => boolean;
  isItemFavorite: (restaurantId: string, itemId: string) => boolean;
  toggleRestaurantFavorite: (restaurantId: string) => Promise<void>;
  toggleItemFavorite: (restaurantId: string, itemId: string) => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchFavorites();
    } else {
      setFavorites([]);
      setLoading(false);
    }
  }, [user]);

  const fetchFavorites = async () => {
    if (!user) return;
    
    setLoading(true);
    const { data, error } = await supabase
      .from('favorites')
      .select('*')
      .eq('user_id', user.id);

    if (error) {
      console.error('Error fetching favorites:', error);
    } else {
      setFavorites(data || []);
    }
    setLoading(false);
  };

  const isRestaurantFavorite = (restaurantId: string) => {
    return favorites.some(f => f.restaurant_id === restaurantId && f.item_id === null);
  };

  const isItemFavorite = (restaurantId: string, itemId: string) => {
    return favorites.some(f => f.restaurant_id === restaurantId && f.item_id === itemId);
  };

  const toggleRestaurantFavorite = async (restaurantId: string) => {
    if (!user) {
      toast.error('Please sign in to save favorites');
      return;
    }

    const existing = favorites.find(f => f.restaurant_id === restaurantId && f.item_id === null);
    
    if (existing) {
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('id', existing.id);

      if (error) {
        toast.error('Failed to remove favorite');
      } else {
        setFavorites(favorites.filter(f => f.id !== existing.id));
        toast.success('Removed from favorites');
      }
    } else {
      const { data, error } = await supabase
        .from('favorites')
        .insert({
          user_id: user.id,
          restaurant_id: restaurantId,
          item_id: null,
        })
        .select()
        .single();

      if (error) {
        toast.error('Failed to add favorite');
      } else {
        setFavorites([...favorites, data]);
        toast.success('Added to favorites!');
      }
    }
  };

  const toggleItemFavorite = async (restaurantId: string, itemId: string) => {
    if (!user) {
      toast.error('Please sign in to save favorites');
      return;
    }

    const existing = favorites.find(f => f.restaurant_id === restaurantId && f.item_id === itemId);
    
    if (existing) {
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('id', existing.id);

      if (error) {
        toast.error('Failed to remove favorite');
      } else {
        setFavorites(favorites.filter(f => f.id !== existing.id));
        toast.success('Removed from favorites');
      }
    } else {
      const { data, error } = await supabase
        .from('favorites')
        .insert({
          user_id: user.id,
          restaurant_id: restaurantId,
          item_id: itemId,
        })
        .select()
        .single();

      if (error) {
        toast.error('Failed to add favorite');
      } else {
        setFavorites([...favorites, data]);
        toast.success('Added to favorites!');
      }
    }
  };

  return (
    <FavoritesContext.Provider value={{ 
      favorites, 
      loading, 
      isRestaurantFavorite, 
      isItemFavorite, 
      toggleRestaurantFavorite, 
      toggleItemFavorite 
    }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}