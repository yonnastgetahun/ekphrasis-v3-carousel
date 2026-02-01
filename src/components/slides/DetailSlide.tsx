import { DetailSlide as DetailSlideType } from '@/lib/slideGenerator';

interface Props {
  slide: DetailSlideType;
}

export default function DetailSlide({ slide }: Props) {
  const { text, subtitle, fontSize } = slide.content;

  return (
    <div
      className="flex flex-col items-center justify-center h-screen w-screen px-10"
      style={{ backgroundColor: slide.background, color: slide.textColor }}
    >
      <p
        className="font-playfair text-center leading-tight max-w-[80vw]"
        style={{ fontSize }}
      >
        {text}
      </p>
      {subtitle && (
        <p className="font-source text-sm tracking-wider uppercase opacity-60 mt-6">
          {subtitle}
        </p>
      )}
    </div>
  );
}
