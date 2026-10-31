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
      <SheetContent className="w-full sm:max-w-md flex flex-col h-full">
        <SheetHeader className="flex-shrink-0">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            Your Cart {items.length > 0 && `(${items.length})`}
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
          <div className="flex flex-col flex-1 min-h-0">
            {/* Scrollable items area */}
            <div className="flex-1 overflow-y-auto py-4 space-y-3 min-h-0">
              {items.map((cartItem) => (
                <div key={cartItem.item.id} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                  {cartItem.item.image && (
                    <img 
                      src={cartItem.item.image} 
                      alt={cartItem.item.name}
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm text-foreground line-clamp-1">
                      {cartItem.item.name}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {cartItem.restaurant.name}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-sm font-bold text-primary">
                        ₹{cartItem.item.price * cartItem.quantity}
                      </p>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7"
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
                          className="h-7 w-7"
                          onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity + 1)}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-destructive hover:text-destructive ml-1"
                          onClick={() => removeItem(cartItem.item.id)}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Fixed bottom section */}
            <div className="flex-shrink-0 border-t border-border pt-4 space-y-4">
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
                className="w-full h-12 text-base font-semibold bg-gradient-to-r from-primary to-primary-glow shadow-md shadow-primary/25"

                onClick={handleCheckout}
              >
                {paymentMethod === 'cod' ? 'Place Order' : `Pay with ${getPaymentMethodName(paymentMethod)}`} • ₹{totalAmount}
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
