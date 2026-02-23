import { useState, useRef, useEffect } from 'react';
import { Header } from '@/components/Header';
import { BottomNav } from '@/components/BottomNav';
import { CartSheet } from '@/components/CartSheet';
import { HomeScreen } from '@/components/screens/HomeScreen';
import { SearchScreen } from '@/components/screens/SearchScreen';
import { UnboxingScreen } from '@/components/screens/UnboxingScreen';
import { FavoritesScreen } from '@/components/screens/FavoritesScreen';
import { OrdersScreen } from '@/components/screens/OrdersScreen';
import { ProfileScreen } from '@/components/screens/ProfileScreen';

type TabType = 'home' | 'unboxing' | 'favorites' | 'orders' | 'profile';

const Index = () => {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [cartOpen, setCartOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayedTab, setDisplayedTab] = useState<TabType>('home');
  const [displaySearch, setDisplaySearch] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeTab !== displayedTab || showSearch !== displaySearch) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setDisplayedTab(activeTab);
        setDisplaySearch(showSearch);
        setIsTransitioning(false);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [activeTab, showSearch, displayedTab, displaySearch]);

  const renderScreen = () => {
    if (displaySearch) {
      return <SearchScreen />;
    }
    
    switch (displayedTab) {
      case 'home':
        return <HomeScreen onSearchClick={handleSearchClick} />;
      case 'unboxing':
        return <UnboxingScreen />;
      case 'favorites':
        return <FavoritesScreen />;
      case 'orders':
        return <OrdersScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  const handleTabChange = (tab: TabType) => {
    setShowSearch(false);
    setActiveTab(tab);
  };

  const handleSearchClick = () => {
    setShowSearch(true);
  };

  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto relative">
      <Header onCartClick={() => setCartOpen(true)} />
      <main className="min-h-[calc(100vh-120px)]">
        <div
          ref={contentRef}
          className="transition-all duration-200 ease-out"
          style={{
            opacity: isTransitioning ? 0 : 1,
            transform: isTransitioning ? 'translateY(8px)' : 'translateY(0)',
          }}
        >
          {renderScreen()}
        </div>
      </main>
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </div>
  );
};

export default Index;
