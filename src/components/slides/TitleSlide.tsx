import { TitleSlide as TitleSlideType } from '@/lib/slideGenerator';

interface Props {
  slide: TitleSlideType;
}

export default function TitleSlide({ slide }: Props) {
  return (
    <div
      className="flex items-center justify-center h-screen w-screen"
      style={{ backgroundColor: slide.background, color: slide.textColor }}
    >
      <div className="text-center px-8">
        <h1 className="font-playfair text-title font-semibold leading-tight tracking-tight mb-4">
          {slide.content.title}
        </h1>
        <p className="font-source text-lg tracking-wider uppercase opacity-60 mb-8">
          {slide.content.subtitle}
        </p>
        <p className="font-garamond text-xl italic opacity-70">
          {slide.content.author}
        </p>
      </div>
    </div>
  );
}
