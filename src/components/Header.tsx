import { ShoppingCart, Zap, Search } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

interface HeaderProps {
  onCartClick: () => void;
  onSearchClick?: () => void;
}

export function Header({ onCartClick, onSearchClick }: HeaderProps) {
  const { totalItems, totalAmount } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between px-4 h-14 max-w-lg mx-auto gap-3">
        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <Zap className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="text-base font-bold text-foreground hidden sm:block">Taste Bomb</span>
        </div>
        
        {/* Search Bar */}
        <div 
          className="flex-1 max-w-xs cursor-pointer"
          onClick={onSearchClick}
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search restaurants & dishes..."
              className="pl-9 h-9 bg-muted/50 border-0 cursor-pointer"
              readOnly
            />
          </div>
        </div>
        
        {/* Cart Button */}
        <button 
          onClick={onCartClick}
          className="relative p-2 rounded-full hover:bg-muted transition-colors flex-shrink-0"
        >
          <ShoppingCart className="w-5 h-5 text-foreground" />
          {totalItems > 0 && (
            <Badge 
              className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-[10px] bg-primary text-primary-foreground border-2 border-card"
            >
              {totalItems}
            </Badge>
          )}
        </button>
      </div>
      
      {totalItems > 0 && (
        <div 
          onClick={onCartClick}
          className="bg-primary text-primary-foreground py-2 px-4 cursor-pointer hover:opacity-90 transition-opacity"
        >
          <div className="flex items-center justify-between max-w-lg mx-auto">
            <span className="text-sm font-medium">{totalItems} item{totalItems > 1 ? 's' : ''} in cart</span>
            <span className="text-sm font-bold">₹{totalAmount}</span>
          </div>
        </div>
      )}
    </header>
  );
}
