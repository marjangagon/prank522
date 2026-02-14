
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Stars } from 'lucide-react';
import FloatingHearts from './components/FloatingHearts';
import ValentineCard from './components/ValentineCard';
import Celebration from './components/Celebration';
import { AppState } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.ASKING);
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [isNoVisible, setIsNoVisible] = useState(true);
  const [yesScale, setYesScale] = useState(1);
  
  const maxNoAttempts = 6;

  const handleNoInteraction = useCallback(() => {
    if (noCount >= maxNoAttempts) {
      setIsNoVisible(false);
      return;
    }

    const nextCount = noCount + 1;
    setNoCount(nextCount);
    
    // Incrementally make the Yes button bigger as No is tried
    setYesScale(prev => prev + 0.25);

    // Randomize new position for the No button
    // Ensure it stays within reasonable screen bounds
    const padding = 100;
    const randomX = (Math.random() - 0.5) * (window.innerWidth - padding * 2);
    const randomY = (Math.random() - 0.5) * (window.innerHeight - padding * 2);
    
    setNoPosition({ x: randomX, y: randomY });

    if (nextCount >= maxNoAttempts) {
      setTimeout(() => setIsNoVisible(false), 300);
    }
  }, [noCount]);

  const handleYesClick = useCallback(() => {
    setState(AppState.ACCEPTED);
    
    // Trigger confetti celebration
    const end = Date.now() + 3 * 1000;
    const colors = ['#ff4d6d', '#ff758f', '#ffb3c1', '#ffffff'];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }, []);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-pink-300 via-red-300 to-pink-400 overflow-hidden px-4">
      {/* Background Decor */}
      <FloatingHearts />
      
      <div className="relative z-10 w-full max-w-lg">
        <AnimatePresence mode="wait">
          {state === AppState.ASKING ? (
            <ValentineCard
              key="asking-card"
              noCount={noCount}
              noPosition={noPosition}
              isNoVisible={isNoVisible}
              yesScale={yesScale}
              onNoHover={handleNoInteraction}
              onNoClick={handleNoInteraction}
              onYesClick={handleYesClick}
            />
          ) : (
            <Celebration key="celebration-view" />
          )}
        </AnimatePresence>
      </div>

      {/* Aesthetic corner decorations */}
      <div className="absolute top-4 left-4 text-white opacity-50 hidden md:block">
        <Heart className="w-12 h-12 animate-pulse fill-white" />
      </div>
      <div className="absolute bottom-4 right-4 text-white opacity-50 hidden md:block">
        <Stars className="w-12 h-12 animate-bounce" />
      </div>
    </div>
  );
};

export default App;
