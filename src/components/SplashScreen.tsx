import { useState, useEffect } from 'react';
import splashLogo from '@/assets/splash-logo.png';
import { cn } from '@/lib/utils';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [phase, setPhase] = useState<'enter' | 'show' | 'exit'>('enter');

  useEffect(() => {
    const enterTimer = setTimeout(() => setPhase('show'), 100);
    const showTimer = setTimeout(() => setPhase('exit'), 6500);
    const exitTimer = setTimeout(() => onComplete(), 7500);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(showTimer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setPhase('exit');
    setTimeout(() => onComplete(), 500);
  };

  return (
    <div 
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-1000 ease-in-out",
        phase === 'exit' ? 'opacity-0' : 'opacity-100'
      )}
      style={{
        background: 'linear-gradient(135deg, #FF6B00 0%, #FF8C00 30%, #FFD700 70%, #FFA500 100%)',
      }}
    >
      {/* Animated circles background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-20"
            style={{
              width: `${150 + i * 80}px`,
              height: `${150 + i * 80}px`,
              border: '2px solid rgba(255,255,255,0.3)',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              animation: `pulse ${2 + i * 0.3}s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>

      {/* Logo */}
      <div 
        className={cn(
          "relative z-10 transition-all duration-700 ease-out",
          phase === 'enter' ? 'scale-0 opacity-0' : 'scale-100 opacity-100',
          phase === 'exit' && 'scale-110 opacity-0'
        )}
      >
        <div className="absolute inset-0 blur-2xl bg-orange-300/50 rounded-full" style={{ transform: 'scale(1.3)' }} />
        <img 
          src={splashLogo} 
          alt="Taste Bomb" 
          className={cn(
            "relative w-48 h-48 object-contain drop-shadow-2xl",
            phase === 'show' && "animate-[subtleBounce_2s_ease-in-out_infinite]"
          )}
          style={{ 
            filter: 'drop-shadow(0 0 20px rgba(255, 165, 0, 0.6))',
          }}
        />
      </div>

      <style>{`
        @keyframes subtleBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>

      {/* Brand Name */}
      <h1 
        className={cn(
          "mt-6 text-5xl font-extrabold tracking-tight transition-all duration-700 ease-out",
          phase === 'enter' ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0',
          phase === 'exit' && 'opacity-0 -translate-y-4'
        )}
        style={{ 
          color: '#FFFFFF',
          textShadow: '0 4px 20px rgba(0,0,0,0.3), 0 2px 4px rgba(0,0,0,0.2)',
          transitionDelay: phase === 'enter' ? '0.3s' : '0s'
        }}
      >
        Taste Bomb
      </h1>

      {/* Tagline */}
      <p 
        className={cn(
          "mt-3 text-xl font-semibold tracking-wide transition-all duration-700 ease-out",
          phase === 'enter' ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0',
          phase === 'exit' && 'opacity-0 -translate-y-4'
        )}
        style={{ 
          color: 'rgba(255,255,255,0.95)',
          textShadow: '0 2px 10px rgba(0,0,0,0.2)',
          transitionDelay: phase === 'enter' ? '0.5s' : '0s'
        }}
      >
        Order Before 5 Minutes!
      </p>

      {/* Loading bar */}
      <div 
        className={cn(
          "mt-10 w-48 h-1.5 rounded-full overflow-hidden transition-all duration-500",
          phase === 'enter' ? 'opacity-0' : 'opacity-100',
          phase === 'exit' && 'opacity-0'
        )}
        style={{ 
          backgroundColor: 'rgba(255,255,255,0.3)',
          transitionDelay: phase === 'enter' ? '0.7s' : '0s'
        }}
      >
        <div 
          className="h-full rounded-full"
          style={{
            backgroundColor: '#FFFFFF',
            width: phase === 'show' ? '100%' : '0%',
            transition: 'width 5.5s ease-out',
            boxShadow: '0 0 10px rgba(255,255,255,0.5)',
          }}
        />
      </div>

      {/* Skip button */}
      <button
        onClick={handleSkip}
        className={cn(
          "absolute bottom-10 px-8 py-2.5 rounded-full font-medium text-sm transition-all duration-500 hover:scale-105 active:scale-95",
          phase === 'enter' ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0',
          phase === 'exit' && 'opacity-0'
        )}
        style={{ 
          backgroundColor: 'rgba(255,255,255,0.2)',
          color: '#FFFFFF',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.3)',
          transitionDelay: phase === 'enter' ? '0.9s' : '0s'
        }}
      >
        Skip
      </button>
    </div>
  );
}
