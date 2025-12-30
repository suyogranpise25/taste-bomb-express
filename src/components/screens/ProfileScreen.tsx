import { User, Settings, HelpCircle, LogOut, MapPin, CreditCard } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

const menuItems = [
  { icon: MapPin, label: 'Saved Addresses', description: 'Manage delivery locations' },
  { icon: CreditCard, label: 'Payment Methods', description: 'Cards and wallets' },
  { icon: Settings, label: 'Settings', description: 'Preferences and notifications' },
  { icon: HelpCircle, label: 'Help & Support', description: 'Get help with orders' },
];

export function ProfileScreen() {
  return (
    <div className="pb-20 p-4">
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16">
              <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold">
                TB
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-lg font-bold text-foreground">Taste Bomb User</h2>
              <p className="text-sm text-muted-foreground">+91 9876543210</p>
              <p className="text-xs text-primary font-medium mt-1">Premium Member ✨</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.label}>
                <button className="w-full flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors text-left">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                    <Icon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                </button>
                {index < menuItems.length - 1 && <Separator />}
              </div>
            );
          })}
        </CardContent>
      </Card>

      <button className="w-full flex items-center justify-center gap-2 mt-6 p-3 text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
        <LogOut className="w-5 h-5" />
        <span className="font-medium">Log Out</span>
      </button>
    </div>
  );
}
