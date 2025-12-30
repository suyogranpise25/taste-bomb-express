import { useState } from 'react';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { PaymentMethodSelector, PaymentMethod } from '@/components/PaymentMethodSelector';
import { toast } from 'sonner';

interface CartSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CartSheet({ open, onOpenChange }: CartSheetProps) {
  const { items, updateQuantity, removeItem, totalAmount, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('gpay');

  const getPaymentMethodName = (method: PaymentMethod) => {
    switch (method) {
      case 'paytm': return 'Paytm';
      case 'phonepe': return 'PhonePe';
      case 'gpay': return 'Google Pay';
      case 'cod': return 'Cash on Delivery';
    }
  };

  const handleCheckout = () => {
    const methodName = getPaymentMethodName(paymentMethod);
    
    if (paymentMethod === 'cod') {
      toast.success('Order placed successfully! 🎉', {
        description: 'Pay ₹' + totalAmount + ' on delivery. Your food will arrive in 25-30 min!',
        duration: 4000,
      });
    } else {
      toast.success(`Payment of ₹${totalAmount} initiated via ${methodName}! 🎉`, {
        description: 'Complete payment in the app. Your food will arrive in 25-30 min!',
        duration: 4000,
      });
    }
    clearCart();
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            Your Cart
          </SheetTitle>
        </SheetHeader>
        
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <ShoppingBag className="w-16 h-16 text-muted-foreground/50 mb-4" />
            <h3 className="font-semibold text-lg text-foreground">Your cart is empty</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Add some delicious items to get started!
            </p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {items.map((cartItem) => (
                <div key={cartItem.item.id} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                  {cartItem.item.image && (
                    <img 
                      src={cartItem.item.image} 
                      alt={cartItem.item.name}
                      className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm text-foreground truncate">
                      {cartItem.item.name}
                    </h4>
                    <p className="text-xs text-muted-foreground truncate">
                      {cartItem.restaurant.name}
                    </p>
                    <p className="text-sm font-bold text-primary mt-1">
                      ₹{cartItem.item.price * cartItem.quantity}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity - 1)}
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="w-6 text-center font-medium text-sm">
                      {cartItem.quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity + 1)}
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => removeItem(cartItem.item.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-border pt-4 space-y-4">
              {/* Payment Method Selection */}
              <PaymentMethodSelector 
                selected={paymentMethod} 
                onSelect={setPaymentMethod} 
              />
              
              <Separator />
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">₹{totalAmount}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="font-medium text-green-600">FREE</span>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="font-bold text-lg text-primary">₹{totalAmount}</span>
                </div>
              </div>
              
              <Button 
                className="w-full h-12 text-base font-semibold"
                onClick={handleCheckout}
              >
                {paymentMethod === 'cod' ? 'Place Order' : `Pay with ${getPaymentMethodName(paymentMethod)}`} • ₹{totalAmount}
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
