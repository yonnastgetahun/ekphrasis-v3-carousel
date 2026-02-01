import { poems, metadata, PoemArtworkPair } from '../../content/poems';

export type SlideType =
  | 'title'
  | 'artwork'
  | 'poem'
  | 'poem-split-1'
  | 'poem-split-2'
  | 'detail'
  | 'gallery-transition'
  | 'title-detail'
  | 'epigraph'
  | 'bio'
  | 'end'
  | 'cta';

export interface BaseSlide {
  id: string;
  type: SlideType;
  background: string;
  textColor: string;
}

export interface TitleSlide extends BaseSlide {
  type: 'title';
  content: {
    title: string;
    subtitle: string;
    author: string;
  };
}

export interface ArtworkSlide extends BaseSlide {
  type: 'artwork';
  poemId: number;
  content: {
    imagePath: string;
    artistName: string;
    artworkTitle: string;
    galleryName: string;
    centered?: boolean;
    small?: boolean;
    captionColor?: string;
  };
}

export interface PoemSlide extends BaseSlide {
  type: 'poem' | 'poem-split-1' | 'poem-split-2';
  poemId: number;
  content: {
    lines: string[];
    galleryName: string;
    fontSize: string;
    lineHeight: string;
  };
}

export interface DetailSlide extends BaseSlide {
  type: 'detail' | 'title-detail';
  poemId: number;
  content: {
    text: string;
    subtitle?: string;
    fontSize: string;
  };
}

export interface GalleryTransitionSlide extends BaseSlide {
  type: 'gallery-transition';
  content: {
    galleryName: string;
  };
}

export interface EpigraphSlide extends BaseSlide {
  type: 'epigraph';
  content: {
    text: string;
    attribution: string;
  };
}

export interface BioSlide extends BaseSlide {
  type: 'bio';
  content: {
    bio: string;
    publication: string;
  };
}

export interface EndSlide extends BaseSlide {
  type: 'end';
  content: {
    title: string;
    subtitle: string;
  };
}

export interface CTASlide extends BaseSlide {
  type: 'cta';
  content: {
    headline: string;
    subheadline: string;
    ctaText: string;
    ctaHref: string;
    poemCount: number;
  };
}

export type Slide =
  | TitleSlide
  | ArtworkSlide
  | PoemSlide
  | DetailSlide
  | GalleryTransitionSlide
  | EpigraphSlide
  | BioSlide
  | EndSlide
  | CTASlide;

let slideIdCounter = 0;
const generateId = () => `slide-${++slideIdCounter}`;

export interface SlideSequenceOptions {
  accessLevel?: 'free' | 'full';
}

const FREE_POEM_LIMIT = 6;

export function generateSlideSequence(options: SlideSequenceOptions = {}): Slide[] {
  const { accessLevel = 'full' } = options;
  const slides: Slide[] = [];
  const poemsToShow = accessLevel === 'free' ? poems.filter(p => p.id <= FREE_POEM_LIMIT) : poems;

  // Slide 1: Opening Title
  slides.push({
    id: generateId(),
    type: 'title',
    background: '#F5F0E8',
    textColor: '#2A1810',
    content: {
      title: metadata.title,
      subtitle: metadata.subtitle,
      author: metadata.author,
    },
  } as TitleSlide);

  // Process each poem according to the spec
  poemsToShow.forEach((poem) => {
    const galleryDisplay = poem.galleryShort || poem.galleryName;

    // Gallery transition (before SAM, James Harris, Greg Kucera, G. Gibson)
    if (poem.id === 2) {
      slides.push({
        id: generateId(),
        type: 'gallery-transition',
        background: '#111111',
        textColor: '#F5F0E8',
        content: { galleryName: 'SEATTLE ART MUSEUM' },
      } as GalleryTransitionSlide);
    } else if (poem.id === 6) {
      slides.push({
        id: generateId(),
        type: 'gallery-transition',
        background: '#111111',
        textColor: '#F5F0E8',
        content: { galleryName: 'JAMES HARRIS GALLERY' },
      } as GalleryTransitionSlide);
    } else if (poem.id === 8) {
      slides.push({
        id: generateId(),
        type: 'gallery-transition',
        background: '#111111',
        textColor: '#F5F0E8',
        content: { galleryName: 'GREG KUCERA GALLERY' },
      } as GalleryTransitionSlide);
    } else if (poem.id === 12) {
      slides.push({
        id: generateId(),
        type: 'gallery-transition',
        background: '#111111',
        textColor: '#F5F0E8',
        content: { galleryName: 'G. GIBSON GALLERY' },
      } as GalleryTransitionSlide);
    }

    // Artwork slide
    const isTitle = poem.id === 6;
    const artworkBg = isTitle ? '#000000' : '#1A1410';
    const captionColor = isTitle ? '#D4A574' : '#F5F0E8';

    slides.push({
      id: generateId(),
      type: 'artwork',
      poemId: poem.id,
      background: artworkBg,
      textColor: '#F5F0E8',
      content: {
        imagePath: poem.imagePath,
        artistName: poem.artistName,
        artworkTitle: poem.artworkTitle,
        galleryName: poem.galleryName,
        centered: poem.id === 3,
        small: poem.id === 6,
        captionColor,
      },
    } as ArtworkSlide);

    // Poem slide(s)
    const lineCount = poem.poemLines.filter(line => line !== '').length;

    // Poem 10 splits across two slides (13 lines)
    if (poem.id === 10) {
      const firstPart = poem.poemLines.slice(0, 7);
      const secondPart = poem.poemLines.slice(7);

      slides.push({
        id: generateId(),
        type: 'poem-split-1',
        poemId: poem.id,
        background: '#F5F0E8',
        textColor: '#2A1810',
        content: {
          lines: firstPart,
          galleryName: galleryDisplay,
          fontSize: '18px',
          lineHeight: '1.9',
        },
      } as PoemSlide);

      slides.push({
        id: generateId(),
        type: 'poem-split-2',
        poemId: poem.id,
        background: '#F5F0E8',
        textColor: '#2A1810',
        content: {
          lines: secondPart,
          galleryName: galleryDisplay,
          fontSize: '18px',
          lineHeight: '1.9',
        },
      } as PoemSlide);
    } else {
      // Title poem (6) and liberation poem (11) - black backgrounds
      const poemBg = (poem.id === 6 || poem.id === 11) ? '#000000' : '#F5F0E8';
      const poemColor = (poem.id === 6) ? '#D4A574' : (poem.id === 11) ? '#FFFFFF' : '#2A1810';

      // Size variations
      let fontSize = '20px';
      let lineHeight = '1.9';
      if (lineCount <= 3) {
        if (poem.id === 6 || poem.id === 11) {
          fontSize = '32px';
          lineHeight = '2.2';
        } else if (poem.id === 5) {
          fontSize = '28px';
          lineHeight = '1.8';
        } else {
          fontSize = '24px';
          lineHeight = '1.8';
        }
      } else if (poem.id === 12) {
        fontSize = '36px';
        lineHeight = '1.4';
      }

      slides.push({
        id: generateId(),
        type: 'poem',
        poemId: poem.id,
        background: poemBg,
        textColor: poemColor,
        content: {
          lines: poem.poemLines,
          galleryName: galleryDisplay,
          fontSize,
          lineHeight,
        },
      } as PoemSlide);
    }

    // Detail slides
    if (poem.id === 3) {
      // "a spoon of honey" detail
      slides.push({
        id: generateId(),
        type: 'detail',
        poemId: poem.id,
        background: '#1A2332',
        textColor: '#F5F0E8',
        content: {
          text: 'a spoon of honey',
          fontSize: '42px',
        },
      } as DetailSlide);
    } else if (poem.id === 6) {
      // Title poem detail
      slides.push({
        id: generateId(),
        type: 'title-detail',
        poemId: poem.id,
        background: '#000000',
        textColor: '#D4A574',
        content: {
          text: metadata.title,
          subtitle: 'Title poem',
          fontSize: '36px',
        },
      } as DetailSlide);
    } else if (poem.id === 9) {
      // "Open sea warfare!" detail
      slides.push({
        id: generateId(),
        type: 'detail',
        poemId: poem.id,
        background: '#1A2838',
        textColor: '#F5F0E8',
        content: {
          text: 'Open sea warfare!',
          fontSize: '42px',
        },
      } as DetailSlide);
    } else if (poem.id === 12) {
      // The period detail
      slides.push({
        id: generateId(),
        type: 'detail',
        poemId: poem.id,
        background: '#1A1410',
        textColor: '#F5F0E8',
        content: {
          text: '.',
          fontSize: '96px',
        },
      } as DetailSlide);
    }
  });

  // Freemium CTA slide (only in free mode)
  if (accessLevel === 'free') {
    slides.push({
      id: generateId(),
      type: 'cta',
      background: '#1A1410',
      textColor: '#F5F0E8',
      content: {
        headline: 'Own the Full Collection',
        subheadline: `You've experienced ${FREE_POEM_LIMIT} of ${poems.length} poems`,
        ctaText: 'Get the Complete Collection',
        ctaHref: '/delivery',
        poemCount: poems.length,
      },
    } as CTASlide);

    return slides;
  }

  // Closing sequence
  slides.push({
    id: generateId(),
    type: 'epigraph',
    background: '#F5F0E8',
    textColor: '#2A1810',
    content: {
      text: metadata.epigraph.text,
      attribution: metadata.epigraph.attribution,
    },
  } as EpigraphSlide);

  slides.push({
    id: generateId(),
    type: 'bio',
    background: '#F5F0E8',
    textColor: '#2A1810',
    content: {
      bio: metadata.bio,
      publication: `${metadata.publication} · ${metadata.date} · ${metadata.location}`,
    },
  } as BioSlide);

  slides.push({
    id: generateId(),
    type: 'end',
    background: '#000000',
    textColor: '#F5F0E8',
    content: {
      title: metadata.title,
      subtitle: metadata.subtitle,
    },
  } as EndSlide);

  return slides;
}
