import { PoemSlide as PoemSlideType } from '@/lib/slideGenerator';

interface Props {
  slide: PoemSlideType;
}

export default function PoemSlide({ slide }: Props) {
  const { lines, galleryName, fontSize, lineHeight } = slide.content;
  const showEllipsis = slide.type === 'poem-split-1' || slide.type === 'poem-split-2';
  const ellipsisTop = slide.type === 'poem-split-2';

  return (
    <div
      className="relative flex flex-col items-center justify-center h-screen w-screen px-8 pt-16 pb-10"
      style={{ backgroundColor: slide.background, color: slide.textColor }}
    >
      {/* Gallery tag - top right */}
      <div className="absolute top-10 right-8 font-source text-caption tracking-wider uppercase opacity-40">
        {galleryName}
      </div>

      {/* Poem content */}
      <div className="max-w-[85vw] sm:max-w-[500px]">
        {showEllipsis && ellipsisTop && (
          <p className="text-center font-garamond mb-6" style={{ fontSize, lineHeight, opacity: 0.5 }}>
            ...
          </p>
        )}

        <div className="font-garamond italic text-center" style={{ fontSize, lineHeight }}>
          {lines.map((line, idx) => {
            if (line === '') {
              return <div key={idx} className="h-8" />;
            }
            return (
              <p key={idx} className="mb-1">
                {line}
              </p>
            );
          })}
        </div>

        {showEllipsis && !ellipsisTop && (
          <p className="text-center font-garamond mt-6" style={{ fontSize, lineHeight, opacity: 0.5 }}>
            ...
          </p>
        )}
      </div>

      {/* Attribution */}
      <div className="absolute bottom-10 text-center font-garamond text-base opacity-60">
        — Yonnas Getahun
      </div>
    </div>
  );
}
