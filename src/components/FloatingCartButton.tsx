import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface FloatingCartButtonProps {
  onClick: () => void;
}

export function FloatingCartButton({ onClick }: FloatingCartButtonProps) {
  const { totalItems, totalAmount } = useCart();

  if (totalItems === 0) return null;

  return (
    <Button
      onClick={onClick}
      className={cn(
        "fixed bottom-6 right-4 left-4 max-w-lg mx-auto h-14 rounded-2xl shadow-lg z-50",
        "flex items-center justify-between px-5"
      )}
    >
      <div className="flex items-center gap-2">
        <div className="relative">
          <ShoppingCart className="w-5 h-5" />
          <span className="absolute -top-2 -right-2 w-5 h-5 bg-background text-primary text-xs font-bold rounded-full flex items-center justify-center">
            {totalItems}
          </span>
        </div>
        <span className="font-semibold">{totalItems} item{totalItems > 1 ? 's' : ''}</span>
      </div>
      <span className="font-bold text-lg">₹{totalAmount}</span>
    </Button>
  );
}
