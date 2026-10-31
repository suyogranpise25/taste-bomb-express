import { ShoppingCart, Zap } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Badge } from '@/components/ui/badge';

interface HeaderProps {
  onCartClick: () => void;
}

export function Header({ onCartClick }: HeaderProps) {
  const { totalItems, totalAmount } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-card/80 backdrop-blur-xl border-b border-border/50 shadow-sm">
      <div className="flex items-center justify-between px-4 h-14 max-w-lg mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-md shadow-primary/30">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground leading-tight tracking-tight">
              Taste Bomb
            </h1>
            <p className="text-[10px] text-primary font-semibold tracking-wide uppercase">
              Order Before 5 min! ⚡
            </p>
          </div>
        </div>
        
        <button 
          onClick={onCartClick}
          className="relative p-2.5 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-all duration-200 active:scale-95"
        >
          <ShoppingCart className="w-5 h-5 text-foreground" />
          {totalItems > 0 && (
            <Badge 
              className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-[10px] bg-primary text-primary-foreground border-2 border-card animate-pulse"
            >
              {totalItems}
            </Badge>
          )}
        </button>
      </div>
      
      {totalItems > 0 && (
        <div 
          onClick={onCartClick}
          className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-2.5 px-4 cursor-pointer hover:opacity-90 transition-all duration-200"
        >
          <div className="flex items-center justify-between max-w-lg mx-auto">
            <span className="text-sm font-medium">
              🛒 {totalItems} item{totalItems > 1 ? 's' : ''} in cart
            </span>
            <span className="text-sm font-bold bg-primary-foreground/20 px-3 py-0.5 rounded-full">
              ₹{totalAmount}
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
