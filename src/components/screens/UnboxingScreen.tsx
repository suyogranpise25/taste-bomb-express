import { Package, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const unboxingItems = [
  { id: 1, title: 'Mystery Momo Box', description: 'Get 8 random momos at a surprise price!', price: 99, emoji: '🎁' },
  { id: 2, title: 'Street Food Combo', description: 'Vada Pav + Samosa + Bhaji + Chai', price: 79, emoji: '🎉' },
  { id: 3, title: 'Biryani Bonanza', description: 'Full biryani + Raita + Salad surprise!', price: 149, emoji: '🍚' },
];

export function UnboxingScreen() {
  return (
    <div className="pb-20 p-4">
      <div className="text-center mb-6">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <Package className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-xl font-bold text-foreground">Unboxing Deals</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Surprise combos at amazing prices!
        </p>
      </div>

      <div className="space-y-4">
        {unboxingItems.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-3xl">
                  {item.emoji}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                  <p className="text-lg font-bold text-primary mt-1">₹{item.price}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="text-center text-xs text-muted-foreground mt-6">
        More surprises coming soon! 🚀
      </p>
    </div>
  );
}
