'use client';

import { motion } from 'framer-motion';

interface GalleryTransitionProps {
  galleryName: string;
  nextColor?: string;
}

export function GalleryTransition({ galleryName, nextColor = '#000000' }: GalleryTransitionProps) {
  return (
    <div className="carousel-card snap-center shrink-0 w-screen h-[100dvh] relative overflow-hidden bg-black flex items-center justify-center">
      <motion.div
        className="text-center space-y-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <motion.div
          className="w-20 h-px bg-white/20 mx-auto"
          initial={{ width: 0 }}
          animate={{ width: '80px' }}
          transition={{ duration: 0.6, delay: 0.5 }}
        />

        <motion.h2
          className="font-source text-sm tracking-[0.25em] uppercase text-white/80"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.7 }}
        >
          {galleryName}
        </motion.h2>

        <motion.div
          className="w-20 h-px bg-white/20 mx-auto"
          initial={{ width: 0 }}
          animate={{ width: '80px' }}
          transition={{ duration: 0.6, delay: 0.9 }}
        />
      </motion.div>

      {/* Next color bleed */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.3, scale: 1.5 }}
        transition={{ duration: 1.2, delay: 1.2 }}
        style={{
          background: `radial-gradient(circle, ${nextColor} 0%, transparent 70%)`,
        }}
      />
    </div>
  );
}
