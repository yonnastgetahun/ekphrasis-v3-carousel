'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ProgressIndicatorProps {
  total: number;
  current: number;
  galleryGroups?: number[];
}

export function ProgressIndicator({ total, current, galleryGroups = [] }: ProgressIndicatorProps) {
  const [visible, setVisible] = useState(true);
  const [hideTimeout, setHideTimeout] = useState<NodeJS.Timeout>();

  useEffect(() => {
    setVisible(true);

    if (hideTimeout) clearTimeout(hideTimeout);

    const timeout = setTimeout(() => {
      setVisible(false);
    }, 3000);

    setHideTimeout(timeout);

    return () => {
      if (hideTimeout) clearTimeout(hideTimeout);
    };
  }, [current]);

  const isGalleryBoundary = (index: number) => {
    return galleryGroups.includes(index);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          style={{
            paddingBottom: 'max(env(safe-area-inset-bottom), 1rem)',
          }}
        >
          {Array.from({ length: total }).map((_, index) => (
            <div key={index} className="flex items-center gap-3">
              <motion.div
                className="rounded-full cursor-pointer transition-all"
                style={{
                  width: index === current ? '8px' : '6px',
                  height: index === current ? '8px' : '6px',
                  backgroundColor: '#FFFFFF',
                  opacity: index === current ? 1 : index < current ? 0.4 : 0.2,
                }}
                whileHover={{ scale: 1.2 }}
              />
              {isGalleryBoundary(index + 1) && index < total - 1 && (
                <div className="w-1 h-px" />
              )}
            </div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
