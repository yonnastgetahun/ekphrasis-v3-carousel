import Image from 'next/image';
import { ArtworkSlide as ArtworkSlideType } from '@/lib/slideGenerator';

interface Props {
  slide: ArtworkSlideType;
}

export default function ArtworkSlide({ slide }: Props) {
  const { imagePath, artistName, artworkTitle, galleryName, centered, small, captionColor } = slide.content;

  return (
    <div
      className="relative flex items-center justify-center h-screen w-screen"
      style={{ backgroundColor: slide.background }}
    >
      <div className={`relative ${centered ? 'max-w-[90vw] max-h-[75vh]' : small ? 'max-w-[50vw] max-h-[60vh]' : 'w-full h-full'}`}>
        <Image
          src={imagePath}
          alt={`${artistName}, ${artworkTitle}`}
          fill={!centered && !small}
          width={centered || small ? 800 : undefined}
          height={centered || small ? 1000 : undefined}
          className={centered || small ? 'object-contain' : 'object-contain'}
          priority
        />
      </div>

      <div
        className="absolute bottom-10 left-5 right-5 text-center"
        style={{
          backgroundColor: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(8px)',
          padding: '12px 16px',
        }}
      >
        <p
          className="font-source text-caption tracking-widest uppercase"
          style={{ color: captionColor || slide.textColor }}
        >
          {artistName}, {artworkTitle} · {galleryName}
        </p>
      </div>
    </div>
  );
}
