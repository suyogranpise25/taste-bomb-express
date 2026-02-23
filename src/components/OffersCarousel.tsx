import { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const offers = [
  {
    id: 1,
    title: '50% OFF',
    subtitle: 'On your first order',
    code: 'WELCOME50',
    emoji: '🎉',
    gradient: 'from-primary to-primary/70',
  },
  {
    id: 2,
    title: 'Free Delivery',
    subtitle: 'Orders above ₹199',
    code: 'FREEDEL',
    emoji: '🚀',
    gradient: 'from-accent-foreground to-primary',
  },
  {
    id: 3,
    title: '₹100 Cashback',
    subtitle: 'Pay via UPI wallet',
    code: 'UPIBACK',
    emoji: '💰',
    gradient: 'from-destructive to-destructive/70',
  },
  {
    id: 4,
    title: 'Buy 1 Get 1',
    subtitle: 'On selected combos',
    code: 'BOGO',
    emoji: '🍔',
    gradient: 'from-primary/80 to-accent-foreground/80',
  },
];

export function OffersCarousel() {
  const [current, setCurrent] = useState(0);
  const touchStart = useRef(0);
  const touchDelta = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % offers.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + offers.length) % offers.length);
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
    touchDelta.current = 0;
    setDragging(true);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    touchDelta.current = e.touches[0].clientX - touchStart.current;
    setDragOffset(touchDelta.current);
  }, []);

  const handleTouchEnd = useCallback(() => {
    setDragging(false);
    setDragOffset(0);
    if (touchDelta.current < -50) next();
    else if (touchDelta.current > 50) prev();
  }, [next, prev]);

  useEffect(() => {
    const interval = setInterval(next, 4000);
    return () => clearInterval(interval);
  }, [next]);

  return (
    <div className="px-4 py-2">
      <div
        className="relative overflow-hidden rounded-2xl touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className={cn("flex ease-out", dragging ? "duration-0" : "transition-transform duration-500")}
          style={{ transform: `translateX(calc(-${current * 100}% + ${dragOffset}px))` }}
        >
          {offers.map((offer) => (
            <div
              key={offer.id}
              className={cn(
                'min-w-full p-5 flex items-center justify-between bg-gradient-to-r text-primary-foreground',
                offer.gradient
              )}
            >
              <div className="flex-1">
                <p className="text-2xl font-bold">{offer.title}</p>
                <p className="text-sm opacity-90 mt-0.5">{offer.subtitle}</p>
                <span className="inline-block mt-2 text-xs font-semibold bg-primary-foreground/20 backdrop-blur-sm rounded-full px-3 py-1">
                  Code: {offer.code}
                </span>
              </div>
              <span className="text-5xl">{offer.emoji}</span>
            </div>
          ))}
        </div>

        {/* Nav buttons */}
        <button
          onClick={prev}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center text-primary-foreground"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={next}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center text-primary-foreground"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
          {offers.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                i === current
                  ? 'w-5 bg-primary-foreground'
                  : 'w-1.5 bg-primary-foreground/40'
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
