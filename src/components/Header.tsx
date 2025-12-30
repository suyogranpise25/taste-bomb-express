import { ShoppingCart, Zap } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Badge } from '@/components/ui/badge';

interface HeaderProps {
  onCartClick: () => void;
}

export function Header({ onCartClick }: HeaderProps) {
  const { totalItems, totalAmount } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between px-4 h-14 max-w-lg mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground leading-tight">Taste Bomb</h1>
            <p className="text-[10px] text-primary font-semibold">Order Before 5 minutes!</p>
          </div>
        </div>
        
        <button 
          onClick={onCartClick}
          className="relative p-2 rounded-full hover:bg-muted transition-colors"
        >
          <ShoppingCart className="w-6 h-6 text-foreground" />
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
