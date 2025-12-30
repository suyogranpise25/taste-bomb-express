import { useState } from 'react';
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

  const renderScreen = () => {
    if (showSearch) {
      return <SearchScreen />;
    }
    
    switch (activeTab) {
      case 'home':
        return <HomeScreen />;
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
      <Header 
        onCartClick={() => setCartOpen(true)} 
        onSearchClick={handleSearchClick}
      />
      <main className="min-h-[calc(100vh-120px)]">
        {renderScreen()}
      </main>
      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </div>
  );
};

export default Index;