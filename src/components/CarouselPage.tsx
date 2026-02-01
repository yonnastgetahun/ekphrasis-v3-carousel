'use client';

import { useState, useEffect } from 'react';
import Carousel from './Carousel';
import { generateSlideSequence, Slide } from '@/lib/slideGenerator';

export default function CarouselPage() {
  const [slides, setSlides] = useState<Slide[] | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlAccess = params.get('access');
    const envAccess = process.env.NEXT_PUBLIC_ACCESS_LEVEL;

    const accessLevel = (urlAccess === 'full' || envAccess === 'full') ? 'full' : 'free';

    setSlides(generateSlideSequence({ accessLevel }));
  }, []);

  if (!slides) {
    return (
      <div className="h-screen w-screen" style={{ backgroundColor: '#000000' }} />
    );
  }

  return <Carousel slides={slides} />;
}
