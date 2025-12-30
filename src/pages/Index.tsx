import { useState } from 'react';
import { CartProvider } from '@/contexts/CartContext';
import { Header } from '@/components/Header';
import { BottomNav } from '@/components/BottomNav';
import { CartSheet } from '@/components/CartSheet';
import { HomeScreen } from '@/components/screens/HomeScreen';
import { SearchScreen } from '@/components/screens/SearchScreen';
import { FavoritesScreen } from '@/components/screens/FavoritesScreen';
import { OrdersScreen } from '@/components/screens/OrdersScreen';
import { ProfileScreen } from '@/components/screens/ProfileScreen';

type TabType = 'home' | 'search' | 'favorites' | 'orders' | 'profile';

function AppContent() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [cartOpen, setCartOpen] = useState(false);

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen />;
      case 'search':
        return <SearchScreen />;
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

  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto relative">
      <Header onCartClick={() => setCartOpen(true)} />
      <main className="min-h-[calc(100vh-120px)]">
        {renderScreen()}
      </main>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </div>
  );
}

const Index = () => {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
};

export default Index;