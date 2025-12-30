import { Package, Gift, Sparkles, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const unboxingItems = [
  {
    id: 1,
    title: 'Mystery Food Box',
    description: 'Get a surprise meal from our top restaurants',
    price: 199,
    originalPrice: 350,
    emoji: '🎁',
    tag: 'Popular',
  },
  {
    id: 2,
    title: 'Chef\'s Special',
    description: 'Curated dishes by our master chefs',
    price: 299,
    originalPrice: 500,
    emoji: '👨‍🍳',
    tag: 'New',
  },
  {
    id: 3,
    title: 'Dessert Surprise',
    description: 'Sweet treats you\'ll love',
    price: 149,
    originalPrice: 250,
    emoji: '🍰',
    tag: 'Sweet',
  },
  {
    id: 4,
    title: 'Combo Blast',
    description: 'Multiple items at unbeatable price',
    price: 399,
    originalPrice: 650,
    emoji: '🍱',
    tag: 'Value',
  },
];

export function UnboxingScreen() {
  return (
    <div className="pb-20 px-4 pt-4">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-3">
          <Package className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">Unboxing</h2>
        <p className="text-muted-foreground text-sm mt-1">
          Mystery boxes with amazing deals!
        </p>
      </div>

      {/* Featured Banner */}
      <Card className="mb-6 bg-gradient-to-r from-primary/20 to-primary/5 border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="text-4xl">🎊</div>
            <div className="flex-1">
              <h3 className="font-bold text-foreground">Daily Surprise!</h3>
              <p className="text-sm text-muted-foreground">
                Open a box and get up to 60% off
              </p>
            </div>
            <Sparkles className="w-6 h-6 text-primary animate-pulse" />
          </div>
        </CardContent>
      </Card>

      {/* Unboxing Items */}
      <div className="space-y-4">
        {unboxingItems.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center text-3xl">
                  {item.emoji}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <Badge variant="secondary" className="text-[10px]">
                      {item.tag}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">
                    {item.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-primary">₹{item.price}</span>
                    <span className="text-xs text-muted-foreground line-through">
                      ₹{item.originalPrice}
                    </span>
                    <Badge className="bg-green-500/10 text-green-600 text-[10px]">
                      {Math.round((1 - item.price / item.originalPrice) * 100)}% OFF
                    </Badge>
                  </div>
                </div>
                <Button size="sm" className="gap-1">
                  <Gift className="w-4 h-4" />
                  Open
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Timer Banner */}
      <Card className="mt-6 bg-muted/50">
        <CardContent className="p-4">
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span className="text-sm">New boxes every 24 hours!</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
