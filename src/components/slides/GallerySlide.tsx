import { GalleryTransitionSlide } from '@/lib/slideGenerator';

interface Props {
  slide: GalleryTransitionSlide;
}

export default function GallerySlide({ slide }: Props) {
  return (
    <div
      className="flex items-center justify-center h-screen w-screen"
      style={{ backgroundColor: slide.background }}
    >
      <p
        className="font-source text-xs tracking-widest uppercase"
        style={{ color: slide.textColor, opacity: 0.7 }}
      >
        {slide.content.galleryName}
      </p>
    </div>
  );
}
