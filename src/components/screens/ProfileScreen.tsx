import { useNavigate } from 'react-router-dom';
import { User, Settings, HelpCircle, LogOut, MapPin, CreditCard, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/contexts/AuthContext';
import { useFavorites } from '@/contexts/FavoritesContext';
import { restaurants } from '@/data/restaurants';
import { toast } from 'sonner';

const menuItems = [
  { icon: MapPin, label: 'Saved Addresses', description: 'Manage delivery locations' },
  { icon: CreditCard, label: 'Payment Methods', description: 'Cards and wallets' },
  { icon: Settings, label: 'Settings', description: 'Preferences and notifications' },
  { icon: HelpCircle, label: 'Help & Support', description: 'Get help with orders' },
];

export function ProfileScreen() {
  const { user, signOut } = useAuth();
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    toast.success('Signed out successfully');
  };

  const favoriteRestaurants = favorites.filter(f => f.item_id === null);
  const favoriteItems = favorites.filter(f => f.item_id !== null);

  if (!user) {
    return (
      <div className="pb-20 p-4">
        <Card className="mb-6">
          <CardContent className="p-6 text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
              <User className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-lg font-bold text-foreground mb-2">Welcome to Taste Bomb</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Sign in to save your favorites and track orders
            </p>
            <button 
              onClick={() => navigate('/auth')}
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Sign In / Sign Up
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const initials = user.user_metadata?.full_name 
    ? user.user_metadata.full_name.split(' ').map((n: string) => n[0]).join('').toUpperCase()
    : user.email?.[0].toUpperCase() || 'U';

  return (
    <div className="pb-20 p-4">
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16">
              <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-lg font-bold text-foreground">
                {user.user_metadata?.full_name || 'Taste Bomb User'}
              </h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <p className="text-xs text-primary font-medium mt-1">Premium Member ✨</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Favorites Summary */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5 text-primary fill-primary" />
            <h3 className="font-semibold text-foreground">Your Favorites</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <p className="text-2xl font-bold text-primary">{favoriteRestaurants.length}</p>
              <p className="text-xs text-muted-foreground">Restaurants</p>
            </div>
            <div className="text-center p-3 bg-muted/50 rounded-lg">
              <p className="text-2xl font-bold text-primary">{favoriteItems.length}</p>
              <p className="text-xs text-muted-foreground">Items</p>
            </div>
          </div>
          {favoriteRestaurants.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {favoriteRestaurants.slice(0, 3).map(fav => {
                const restaurant = restaurants.find(r => r.id === fav.restaurant_id);
                return restaurant ? (
                  <span key={fav.id} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                    {restaurant.emoji} {restaurant.name}
                  </span>
                ) : null;
              })}
              {favoriteRestaurants.length > 3 && (
                <span className="text-xs text-muted-foreground">
                  +{favoriteRestaurants.length - 3} more
                </span>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.label}>
                <button className="w-full flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors text-left">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                    <Icon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                </button>
                {index < menuItems.length - 1 && <Separator />}
              </div>
            );
          })}
        </CardContent>
      </Card>

      <button 
        onClick={handleSignOut}
        className="w-full flex items-center justify-center gap-2 mt-6 p-3 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
      >
        <LogOut className="w-5 h-5" />
        <span className="font-medium">Log Out</span>
      </button>
    </div>
  );
}