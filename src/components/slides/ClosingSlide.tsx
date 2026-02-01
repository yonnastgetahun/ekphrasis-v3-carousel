import { EpigraphSlide, BioSlide, EndSlide } from '@/lib/slideGenerator';

type ClosingSlideType = EpigraphSlide | BioSlide | EndSlide;

interface Props {
  slide: ClosingSlideType;
}

export default function ClosingSlide({ slide }: Props) {
  if (slide.type === 'epigraph') {
    return (
      <div
        className="flex flex-col items-center justify-center h-screen w-screen px-10"
        style={{ backgroundColor: slide.background, color: slide.textColor }}
      >
        <div className="w-20 h-px bg-current opacity-30 mb-8" />
        <p className="font-garamond italic text-xl text-center leading-relaxed max-w-[500px] mb-6">
          "{slide.content.text}"
        </p>
        <p className="font-source text-sm opacity-60">
          — {slide.content.attribution}
        </p>
      </div>
    );
  }

  if (slide.type === 'bio') {
    return (
      <div
        className="flex flex-col items-center justify-center h-screen w-screen px-10"
        style={{ backgroundColor: slide.background, color: slide.textColor }}
      >
        <div className="text-center max-w-[500px] space-y-6">
          <p className="font-source text-sm leading-normal opacity-80">
            {slide.content.bio}
          </p>
          <p className="font-source text-sm opacity-60">
            {slide.content.publication}
          </p>
        </div>
      </div>
    );
  }

  // End slide
  return (
    <div
      className="flex items-center justify-center h-screen w-screen"
      style={{ backgroundColor: slide.background, color: slide.textColor }}
    >
      <div className="text-center px-8">
        <p className="font-playfair text-2xl leading-tight mb-3">
          {slide.content.title}
        </p>
        <p className="font-source text-sm tracking-wider uppercase opacity-60">
          {slide.content.subtitle}
        </p>
      </div>
    </div>
  );
}
