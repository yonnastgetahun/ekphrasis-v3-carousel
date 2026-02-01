'use client';

import { useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Slide } from '@/lib/slideGenerator';
import TitleSlide from './slides/TitleSlide';
import ArtworkSlide from './slides/ArtworkSlide';
import PoemSlide from './slides/PoemSlide';
import GallerySlide from './slides/GallerySlide';
import DetailSlide from './slides/DetailSlide';
import ClosingSlide from './slides/ClosingSlide';
import CTASlide from './slides/CTASlide';

interface Props {
  slides: Slide[];
}

export default function Carousel({ slides }: Props) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    axis: 'x',
    loop: false,
    align: 'start',
    skipSnaps: false,
    dragFree: false,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        scrollPrev();
      } else if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        scrollNext();
      } else if (e.key === 'Home') {
        emblaApi?.scrollTo(0);
      } else if (e.key === 'End') {
        emblaApi?.scrollTo(slides.length - 1);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        scrollPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [emblaApi, scrollNext, scrollPrev, slides.length]);

  const renderSlide = (slide: Slide) => {
    switch (slide.type) {
      case 'title':
        return <TitleSlide slide={slide} />;
      case 'artwork':
        return <ArtworkSlide slide={slide} />;
      case 'poem':
      case 'poem-split-1':
      case 'poem-split-2':
        return <PoemSlide slide={slide} />;
      case 'detail':
      case 'title-detail':
        return <DetailSlide slide={slide} />;
      case 'gallery-transition':
        return <GallerySlide slide={slide} />;
      case 'cta':
        return <CTASlide slide={slide} />;
      case 'epigraph':
      case 'bio':
      case 'end':
        return <ClosingSlide slide={slide} />;
      default:
        return null;
    }
  };

  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex">
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="flex-[0_0_100%] min-w-0"
            style={{ scrollSnapAlign: 'start' }}
          >
            {renderSlide(slide)}
          </div>
        ))}
      </div>
    </div>
  );
}
