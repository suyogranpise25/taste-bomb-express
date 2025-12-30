import { useState, useEffect } from 'react';
import splashLogo from '@/assets/splash-logo.png';
import { cn } from '@/lib/utils';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [phase, setPhase] = useState<'enter' | 'show' | 'exit'>('enter');

  useEffect(() => {
    // Phase 1: Enter animation
    const enterTimer = setTimeout(() => setPhase('show'), 150);
    
    // Phase 2: Show for extended duration (6-8 seconds total)
    const showTimer = setTimeout(() => setPhase('exit'), 6000);
    
    // Phase 3: Exit with smooth fade (1.5s transition)
    const exitTimer = setTimeout(() => onComplete(), 7500);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(showTimer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setPhase('exit');
    setTimeout(() => onComplete(), 800);
  };

  return (
    <div 
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-1000 ease-in-out",
        phase === 'exit' ? 'opacity-0' : 'opacity-100'
      )}
      style={{
        background: 'radial-gradient(circle at center, #FFD700 0%, #FFA500 50%, #FF8C00 100%)',
      }}
    >
      {/* Animated background dots */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-orange-400/30 animate-pulse"
            style={{
              width: `${8 + Math.random() * 16}px`,
              height: `${8 + Math.random() * 16}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${1 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Explosion rays */}
      <div className="absolute inset-0 flex items-center justify-center">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className={cn(
              "absolute h-1 bg-gradient-to-r from-yellow-300 to-transparent origin-left",
              phase === 'enter' ? 'w-0' : 'w-[200px]'
            )}
            style={{
              transform: `rotate(${i * 30}deg)`,
              transition: `width 0.8s ease-out ${0.1 + i * 0.05}s`,
            }}
          />
        ))}
      </div>

      {/* Main logo container */}
      <div 
        className={cn(
          "relative z-10 transition-all duration-700 ease-out",
          phase === 'enter' ? 'scale-0 rotate-180' : 'scale-100 rotate-0',
          phase === 'exit' && 'scale-150 opacity-0'
        )}
      >
        {/* Glow effect */}
        <div 
          className={cn(
            "absolute inset-0 blur-3xl bg-yellow-400/50 rounded-full transition-all duration-1000",
            phase === 'show' && 'animate-pulse'
          )}
          style={{ transform: 'scale(1.5)' }}
        />
        
        {/* Logo image */}
        <img 
          src={splashLogo} 
          alt="Street Bomb" 
          className={cn(
            "relative w-72 h-72 object-contain drop-shadow-2xl",
            phase === 'show' && 'animate-bounce'
          )}
          style={{
            filter: 'drop-shadow(0 0 30px rgba(255, 165, 0, 0.8))',
            animationDuration: '2s',
          }}
        />

        {/* Sparkle effects */}
        {phase === 'show' && (
          <>
            <div className="absolute -top-4 -right-4 w-8 h-8 animate-ping">
              <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" fill="#FFD700" />
              </svg>
            </div>
            <div className="absolute -bottom-2 -left-6 w-6 h-6 animate-ping" style={{ animationDelay: '0.5s' }}>
              <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" fill="#FF6B00" />
              </svg>
            </div>
            <div className="absolute top-1/2 -right-8 w-5 h-5 animate-ping" style={{ animationDelay: '0.3s' }}>
              <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" fill="#FFFF00" />
              </svg>
            </div>
          </>
        )}
      </div>

      {/* Loading text */}
      <div 
        className={cn(
          "mt-8 text-center transition-all duration-500",
          phase === 'enter' ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0',
          phase === 'exit' && 'opacity-0 -translate-y-4'
        )}
        style={{ transitionDelay: phase === 'enter' ? '0.5s' : '0s' }}
      >
        <p className="text-2xl font-bold text-white drop-shadow-lg">
          Loading delicious food...
        </p>
        
        {/* Animated loading dots */}
        <div className="flex justify-center gap-2 mt-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-3 h-3 rounded-full bg-white animate-bounce"
              style={{
                animationDelay: `${i * 0.15}s`,
                boxShadow: '0 0 10px rgba(255, 255, 255, 0.8)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom food emojis floating up */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
        {['🍔', '🍕', '🌮', '🍜', '🍱', '🥟', '🍛', '🥤'].map((emoji, i) => (
          <div
            key={i}
            className={cn(
              "absolute text-3xl transition-all duration-[2000ms]",
              phase !== 'enter' ? 'bottom-32 opacity-0' : 'bottom-0 opacity-100'
            )}
            style={{
              left: `${10 + i * 11}%`,
              transitionDelay: `${0.5 + i * 0.1}s`,
            }}
          >
            {emoji}
          </div>
        ))}
      </div>

      {/* Skip button */}
      <button
        onClick={handleSkip}
        className={cn(
          "absolute bottom-8 px-6 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white font-medium text-sm border border-white/30 transition-all duration-500 hover:bg-white/30 hover:scale-105 active:scale-95",
          phase === 'enter' ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0',
          phase === 'exit' && 'opacity-0'
        )}
        style={{ transitionDelay: phase === 'enter' ? '1s' : '0s' }}
      >
        Skip
      </button>
    </div>
  );
}
