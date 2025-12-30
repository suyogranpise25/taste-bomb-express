import { forwardRef } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export type PaymentMethod = 'paytm' | 'phonepe' | 'gpay' | 'cod';

interface PaymentMethodSelectorProps {
  selected: PaymentMethod;
  onSelect: (method: PaymentMethod) => void;
}

const paymentMethods = [
  {
    id: 'paytm' as PaymentMethod,
    name: 'Paytm',
    icon: '💳',
    color: 'bg-blue-500/10 border-blue-500/30',
    selectedColor: 'bg-blue-500/20 border-blue-500',
  },
  {
    id: 'phonepe' as PaymentMethod,
    name: 'PhonePe',
    icon: '📱',
    color: 'bg-purple-500/10 border-purple-500/30',
    selectedColor: 'bg-purple-500/20 border-purple-500',
  },
  {
    id: 'gpay' as PaymentMethod,
    name: 'Google Pay',
    icon: '🔷',
    color: 'bg-green-500/10 border-green-500/30',
    selectedColor: 'bg-green-500/20 border-green-500',
  },
  {
    id: 'cod' as PaymentMethod,
    name: 'Cash on Delivery',
    icon: '💵',
    color: 'bg-amber-500/10 border-amber-500/30',
    selectedColor: 'bg-amber-500/20 border-amber-500',
  },
];

export const PaymentMethodSelector = forwardRef<HTMLDivElement, PaymentMethodSelectorProps>(
  ({ selected, onSelect }, ref) => {
    return (
      <div ref={ref} className="space-y-2">
        <h3 className="text-sm font-medium text-foreground mb-3">Payment Method</h3>
        <div className="grid grid-cols-2 gap-2">
          {paymentMethods.map((method) => (
            <button
              key={method.id}
              onClick={() => onSelect(method.id)}
              className={cn(
                "relative flex items-center gap-2 p-3 rounded-xl border-2 transition-all",
                selected === method.id ? method.selectedColor : method.color
              )}
            >
              <span className="text-xl">{method.icon}</span>
              <span className="text-sm font-medium text-foreground">{method.name}</span>
              {selected === method.id && (
                <div className="absolute top-1 right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                  <Check className="w-2.5 h-2.5 text-primary-foreground" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }
);

PaymentMethodSelector.displayName = 'PaymentMethodSelector';
