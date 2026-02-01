'use client';

import { useState, useRef, ReactNode, useEffect } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';

type RevealMechanic =
  | 'vertical-scroll'
  | 'tap-hold'
  | 'double-tap'
  | 'timed'
  | 'parallax-scroll'
  | 'split-view'
  | 'long-pause'
  | 'scrub';

interface CardRevealProps {
  artwork: ReactNode;
  poem: ReactNode;
  revealMechanic: RevealMechanic;
  timedDelay?: number;
  onRevealChange?: (revealed: boolean) => void;
}

export function CardReveal({
  artwork,
  poem,
  revealMechanic,
  timedDelay = 2500,
  onRevealChange
}: CardRevealProps) {
  const [revealed, setRevealed] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const [holding, setHolding] = useState(false);
  const tapTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const holdTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const timedTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const scrollY = useMotionValue(0);
  const poemOpacity = useTransform(scrollY, [0, 100], [0, 1]);
  const artworkOpacity = useTransform(scrollY, [0, 100], [1, 0.2]);

  useEffect(() => {
    if (revealMechanic === 'timed' || revealMechanic === 'long-pause') {
      const delay = revealMechanic === 'long-pause' ? 4000 : timedDelay;
      timedTimeoutRef.current = setTimeout(() => {
        setRevealed(true);
        onRevealChange?.(true);
      }, delay);
    }

    return () => {
      if (timedTimeoutRef.current) clearTimeout(timedTimeoutRef.current);
    };
  }, [revealMechanic, timedDelay, onRevealChange]);

  const handleTap = () => {
    if (revealMechanic === 'double-tap') {
      setTapCount(prev => prev + 1);

      if (tapTimeoutRef.current) clearTimeout(tapTimeoutRef.current);

      tapTimeoutRef.current = setTimeout(() => {
        if (tapCount + 1 === 2) {
          const newRevealed = !revealed;
          setRevealed(newRevealed);
          onRevealChange?.(newRevealed);
        }
        setTapCount(0);
      }, 300);
    }
  };

  const handleTouchStart = () => {
    if (revealMechanic === 'tap-hold') {
      holdTimeoutRef.current = setTimeout(() => {
        setHolding(true);
        setRevealed(true);
        onRevealChange?.(true);
      }, 600);
    }
  };

  const handleTouchEnd = () => {
    if (revealMechanic === 'tap-hold') {
      if (holdTimeoutRef.current) clearTimeout(holdTimeoutRef.current);
      setHolding(false);
      setRevealed(false);
      onRevealChange?.(false);
    }
  };

  const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
    if (revealMechanic === 'vertical-scroll' || revealMechanic === 'parallax-scroll') {
      const scrollTop = event.currentTarget.scrollTop;
      scrollY.set(scrollTop);

      if (scrollTop > 50 && !revealed) {
        setRevealed(true);
        onRevealChange?.(true);
      } else if (scrollTop < 10 && revealed) {
        setRevealed(false);
        onRevealChange?.(false);
      }
    }
  };

  // Vertical scroll mechanics
  if (revealMechanic === 'vertical-scroll' || revealMechanic === 'parallax-scroll') {
    return (
      <div
        className="w-full h-full overflow-y-auto overflow-x-hidden scroll-smooth"
        onScroll={handleScroll}
      >
        <div className="relative min-h-[200vh]">
          <motion.div
            className="sticky top-0 h-[100dvh]"
            style={{ opacity: revealMechanic === 'parallax-scroll' ? artworkOpacity : 1 }}
          >
            {artwork}
          </motion.div>

          <motion.div
            className="absolute top-[60vh] left-0 right-0 pb-[40vh]"
            style={{
              opacity: revealMechanic === 'parallax-scroll' ? poemOpacity : revealed ? 1 : 0
            }}
          >
            {poem}
          </motion.div>
        </div>
      </div>
    );
  }

  // Split view mechanic
  if (revealMechanic === 'split-view') {
    const [splitRatio, setSplitRatio] = useState(50);

    const handleSplitScroll = (event: React.UIEvent<HTMLDivElement>) => {
      const scrollTop = event.currentTarget.scrollTop;
      const maxScroll = 200;
      const ratio = 50 - (scrollTop / maxScroll) * 30; // 50% to 20%
      setSplitRatio(Math.max(20, Math.min(80, ratio)));
    };

    return (
      <div
        className="w-full h-full overflow-y-auto overflow-x-hidden"
        onScroll={handleSplitScroll}
      >
        <div className="min-h-[150vh]">
          <div
            className="sticky top-0 w-full transition-all duration-300"
            style={{ height: `${splitRatio}vh` }}
          >
            {artwork}
          </div>
          <div
            className="w-full bg-black/80 backdrop-blur-sm transition-all duration-300"
            style={{ minHeight: `${100 - splitRatio}vh` }}
          >
            {poem}
          </div>
        </div>
      </div>
    );
  }

  // Tap and hold mechanic
  if (revealMechanic === 'tap-hold') {
    return (
      <div
        className="w-full h-full relative"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleTouchStart}
        onMouseUp={handleTouchEnd}
        onMouseLeave={handleTouchEnd}
      >
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: holding ? 0.2 : 1 }}
          transition={{ duration: 0.4 }}
        >
          {artwork}
        </motion.div>

        <AnimatePresence>
          {holding && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-transparent to-black/95"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {poem}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Double tap mechanic
  if (revealMechanic === 'double-tap') {
    return (
      <div className="w-full h-full relative" onClick={handleTap}>
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: revealed ? 0.3 : 1 }}
          transition={{ duration: 0.4 }}
        >
          {artwork}
        </motion.div>

        <AnimatePresence>
          {revealed && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {poem}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Timed or long-pause mechanics
  if (revealMechanic === 'timed' || revealMechanic === 'long-pause') {
    return (
      <div className="w-full h-full relative">
        {artwork}

        <AnimatePresence>
          {revealed && (
            <motion.div
              className="absolute bottom-0 left-0 right-0"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: revealMechanic === 'long-pause' ? 3 : 1,
                ease: 'easeInOut'
              }}
            >
              {poem}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Default fallback
  return (
    <div className="w-full h-full relative">
      {artwork}
      {revealed && poem}
    </div>
  );
}
