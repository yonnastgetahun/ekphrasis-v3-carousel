'use client';

import { ReactNode } from 'react';

interface CarouselCardProps {
  children: ReactNode;
  bgColor: string;
  isGradient?: boolean;
}

export function CarouselCard({ children, bgColor, isGradient }: CarouselCardProps) {
  return (
    <div
      className="carousel-card snap-center shrink-0 w-screen h-[100dvh] relative overflow-hidden"
      style={{
        background: isGradient ? bgColor : undefined,
        backgroundColor: !isGradient ? bgColor : undefined,
      }}
    >
      <div className="w-full h-full flex flex-col items-center justify-center safe-area-padding">
        {children}
      </div>
    </div>
  );
}
