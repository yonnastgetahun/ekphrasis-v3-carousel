import { CTASlide as CTASlideType } from '@/lib/slideGenerator';

interface Props {
  slide: CTASlideType;
}

export default function CTASlide({ slide }: Props) {
  const { headline, subheadline, ctaText, ctaHref } = slide.content;

  return (
    <div
      className="flex flex-col items-center justify-center h-screen w-screen px-10"
      style={{ backgroundColor: slide.background, color: slide.textColor }}
    >
      <div className="w-20 h-px mb-12" style={{ backgroundColor: '#D4A574' }} />

      <h2 className="font-playfair text-display-lg text-center leading-tight mb-6">
        {headline}
      </h2>

      <p className="font-garamond italic text-xl text-center opacity-70 mb-12">
        {subheadline}
      </p>

      <a
        href={ctaHref}
        className="inline-block font-source text-sm tracking-wider uppercase px-10 py-4 transition-colors duration-300"
        style={{
          border: '1px solid #D4A574',
          color: '#D4A574',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#D4A574';
          e.currentTarget.style.color = '#1A1410';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = '#D4A574';
        }}
      >
        {ctaText}
      </a>
    </div>
  );
}
