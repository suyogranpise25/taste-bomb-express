import { Home, Package, Heart, ClipboardList, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFavorites } from '@/contexts/FavoritesContext';

type TabType = 'home' | 'unboxing' | 'favorites' | 'orders' | 'profile';

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const { favorites } = useFavorites();

  const tabs = [
    { id: 'home' as TabType, label: 'Home', icon: Home, badge: 0 },
    { id: 'unboxing' as TabType, label: 'Unboxing', icon: Package, badge: 0 },
    { id: 'favorites' as TabType, label: 'Favorites', icon: Heart, badge: favorites.length },
    { id: 'orders' as TabType, label: 'Orders', icon: ClipboardList, badge: 0 },
    { id: 'profile' as TabType, label: 'Profile', icon: User, badge: 0 },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-t border-border/50 safe-area-bottom">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex flex-col items-center justify-center flex-1 h-full transition-all duration-300 relative rounded-2xl mx-0.5",
                isActive 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <span className="absolute inset-1 bg-gradient-to-t from-primary/15 to-primary/5 rounded-2xl" />
              )}
              <div className="relative z-10">
                <Icon 
                  className={cn(
                    "w-5 h-5 transition-all duration-300",
                    isActive && "scale-110",
                    tab.id === 'favorites' && isActive && "fill-current"
                  )} 
                />
                {tab.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 text-[10px] font-bold bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-sm">
                    {tab.badge > 99 ? '99+' : tab.badge}
                  </span>
                )}
              </div>
              <span className={cn(
                "text-[10px] mt-1 font-medium relative z-10 transition-all duration-300",
                isActive && "font-bold"
              )}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
