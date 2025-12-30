import { ClipboardList, Clock, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const mockOrders = [
  { 
    id: 'ORD001', 
    items: ['VEG Steamed Momos x2', 'Cold Coffee'], 
    total: 140, 
    status: 'delivered',
    time: '2 hours ago'
  },
  { 
    id: 'ORD002', 
    items: ['Chicken Biryani', 'Raita'], 
    total: 95, 
    status: 'preparing',
    time: '10 mins ago'
  },
];

export function OrdersScreen() {
  return (
    <div className="pb-20 p-4">
      <div className="text-center mb-6">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
          <ClipboardList className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-xl font-bold text-foreground">Your Orders</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Track all your delicious orders
        </p>
      </div>

      {mockOrders.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No orders yet. Start ordering!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {mockOrders.map((order) => (
            <Card key={order.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-foreground">#{order.id}</p>
                    <p className="text-xs text-muted-foreground">{order.time}</p>
                  </div>
                  <Badge variant={order.status === 'delivered' ? 'secondary' : 'default'}>
                    {order.status === 'delivered' ? (
                      <><CheckCircle className="w-3 h-3 mr-1" /> Delivered</>
                    ) : (
                      <><Clock className="w-3 h-3 mr-1" /> Preparing</>
                    )}
                  </Badge>
                </div>
                <div className="space-y-1">
                  {order.items.map((item, i) => (
                    <p key={i} className="text-sm text-muted-foreground">{item}</p>
                  ))}
                </div>
                <p className="text-sm font-bold text-primary mt-2">₹{order.total}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
