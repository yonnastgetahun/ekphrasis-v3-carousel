import React from 'react';
import path from 'path';
import fs from 'fs';
import {
  Document,
  Page,
  Text,
  View,
  Image,
  Font,
  StyleSheet,
  renderToFile,
} from '@react-pdf/renderer';
import { poems, metadata, galleryOrder } from '../content/poems';

// ── Font Registration ──────────────────────────────────────────────

const fontsDir = path.join(__dirname, 'fonts');

Font.register({
  family: 'Playfair Display',
  fonts: [
    { src: path.join(fontsDir, 'PlayfairDisplay-Regular.ttf'), fontWeight: 'normal' },
    { src: path.join(fontsDir, 'PlayfairDisplay-Regular.ttf'), fontWeight: 'semibold' },
    { src: path.join(fontsDir, 'PlayfairDisplay-Regular.ttf'), fontWeight: 'bold' },
    { src: path.join(fontsDir, 'PlayfairDisplay-Italic.ttf'), fontStyle: 'italic' },
  ],
});

Font.register({
  family: 'EB Garamond',
  fonts: [
    { src: path.join(fontsDir, 'EBGaramond-Regular.ttf'), fontWeight: 'normal' },
    { src: path.join(fontsDir, 'EBGaramond-Italic.ttf'), fontStyle: 'italic' },
  ],
});

Font.register({
  family: 'Source Sans 3',
  fonts: [
    { src: path.join(fontsDir, 'SourceSans3-Regular.ttf'), fontWeight: 'normal' },
    { src: path.join(fontsDir, 'SourceSans3-Regular.ttf'), fontWeight: 'light' },
  ],
});

// ── Colors ─────────────────────────────────────────────────────────

const C = {
  cream: '#F5F0E8',
  darkBrown: '#1A1410',
  textDark: '#2A1810',
  gold: '#D4A574',
  black: '#000000',
};

// ── Styles ─────────────────────────────────────────────────────────

const s = StyleSheet.create({
  // Cover
  coverPage: {
    backgroundColor: C.cream,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 60,
  },
  coverTitle: {
    fontFamily: 'Playfair Display',
    fontSize: 32,
    color: C.textDark,
    textAlign: 'center',
    marginBottom: 12,
  },
  coverSubtitle: {
    fontFamily: 'Source Sans 3',
    fontSize: 12,
    letterSpacing: 3,
    color: C.textDark,
    opacity: 0.6,
    textTransform: 'uppercase',
    marginBottom: 24,
  },
  coverAuthor: {
    fontFamily: 'EB Garamond',
    fontStyle: 'italic',
    fontSize: 16,
    color: C.textDark,
    opacity: 0.7,
  },
  coverRule: {
    width: 60,
    height: 1,
    backgroundColor: C.gold,
    marginBottom: 30,
  },

  // TOC
  tocPage: {
    backgroundColor: C.cream,
    padding: 60,
    paddingTop: 80,
  },
  tocHeading: {
    fontFamily: 'Source Sans 3',
    fontSize: 10,
    letterSpacing: 3,
    color: C.textDark,
    opacity: 0.5,
    textTransform: 'uppercase',
    marginBottom: 30,
    textAlign: 'center',
  },
  tocGallery: {
    fontFamily: 'Source Sans 3',
    fontSize: 9,
    letterSpacing: 2,
    color: C.gold,
    textTransform: 'uppercase',
    marginTop: 18,
    marginBottom: 8,
  },
  tocEntry: {
    fontFamily: 'EB Garamond',
    fontStyle: 'italic',
    fontSize: 11,
    color: C.textDark,
    marginBottom: 4,
    paddingLeft: 12,
  },

  // Artwork page
  artworkPage: {
    backgroundColor: C.darkBrown,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  artworkImage: {
    maxWidth: '85%',
    maxHeight: '75%',
    objectFit: 'contain',
  },
  artworkCaption: {
    fontFamily: 'Source Sans 3',
    fontSize: 8,
    letterSpacing: 2,
    color: C.cream,
    opacity: 0.7,
    textTransform: 'uppercase',
    textAlign: 'center',
    marginTop: 20,
  },

  // Poem page
  poemPage: {
    backgroundColor: C.cream,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 60,
  },
  poemGallery: {
    fontFamily: 'Source Sans 3',
    fontSize: 8,
    letterSpacing: 2,
    color: C.textDark,
    opacity: 0.4,
    textTransform: 'uppercase',
    marginBottom: 30,
  },
  poemLine: {
    fontFamily: 'EB Garamond',
    fontStyle: 'italic',
    fontSize: 13,
    color: C.textDark,
    textAlign: 'center',
    lineHeight: 2,
    marginBottom: 2,
  },
  poemBlank: {
    height: 14,
  },
  poemAttribution: {
    fontFamily: 'EB Garamond',
    fontSize: 10,
    color: C.textDark,
    opacity: 0.6,
    marginTop: 30,
  },

  // Colophon
  colophonPage: {
    backgroundColor: C.cream,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 60,
  },
  colophonRule: {
    width: 60,
    height: 1,
    backgroundColor: C.gold,
    marginBottom: 30,
  },
  colophonBio: {
    fontFamily: 'Source Sans 3',
    fontSize: 10,
    color: C.textDark,
    opacity: 0.8,
    textAlign: 'center',
    marginBottom: 16,
  },
  colophonPub: {
    fontFamily: 'Source Sans 3',
    fontSize: 9,
    color: C.textDark,
    opacity: 0.5,
    textAlign: 'center',
    marginBottom: 30,
  },
  colophonEpigraph: {
    fontFamily: 'EB Garamond',
    fontStyle: 'italic',
    fontSize: 12,
    color: C.textDark,
    textAlign: 'center',
    marginBottom: 8,
  },
  colophonAttribution: {
    fontFamily: 'Source Sans 3',
    fontSize: 9,
    color: C.textDark,
    opacity: 0.6,
  },
});

// ── Helpers ────────────────────────────────────────────────────────

const imagesDir = path.join(__dirname, '..', 'public', 'images');

function getImagePath(poem: (typeof poems)[0]): string {
  const filename = poem.imagePath.replace('/images/', '');
  return path.join(imagesDir, filename);
}

// Group poems by gallery
function groupByGallery() {
  const groups: { gallery: string; poems: typeof poems }[] = [];
  const map = new Map<string, typeof poems>();

  for (const poem of poems) {
    const key = poem.galleryName;
    if (!map.has(key)) {
      map.set(key, []);
    }
    map.get(key)!.push(poem);
  }

  for (const gallery of galleryOrder) {
    if (map.has(gallery)) {
      groups.push({ gallery, poems: map.get(gallery)! });
    }
  }

  return groups;
}

// ── Document ───────────────────────────────────────────────────────

const EkphrasisPDF = () => {
  const groups = groupByGallery();

  return (
    <Document
      title={metadata.title}
      author={metadata.author}
      subject={metadata.subtitle}
    >
      {/* Cover */}
      <Page size="A5" style={s.coverPage}>
        <View style={s.coverRule} />
        <Text style={s.coverTitle}>{metadata.title}</Text>
        <Text style={s.coverSubtitle}>{metadata.subtitle}</Text>
        <Text style={s.coverAuthor}>{metadata.author}</Text>
      </Page>

      {/* Table of Contents */}
      <Page size="A5" style={s.tocPage}>
        <Text style={s.tocHeading}>Contents</Text>
        {groups.map((group) => (
          <View key={group.gallery}>
            <Text style={s.tocGallery}>{group.gallery}</Text>
            {group.poems.map((poem) => (
              <Text key={poem.id} style={s.tocEntry}>
                {poem.artistName}, {poem.artworkTitle}
              </Text>
            ))}
          </View>
        ))}
      </Page>

      {/* Poem spreads */}
      {poems.map((poem) => {
        const imgPath = getImagePath(poem);
        const galleryDisplay = poem.galleryShort || poem.galleryName;

        return (
          <React.Fragment key={poem.id}>
            {/* Artwork page */}
            <Page size="A5" style={s.artworkPage}>
              {fs.existsSync(imgPath) && (
                <Image src={imgPath} style={s.artworkImage} />
              )}
              <Text style={s.artworkCaption}>
                {poem.artistName}, {poem.artworkTitle} · {poem.galleryName}
              </Text>
            </Page>

            {/* Poem page */}
            <Page size="A5" style={s.poemPage}>
              <Text style={s.poemGallery}>{galleryDisplay}</Text>
              <View>
                {poem.poemLines.map((line, i) =>
                  line === '' ? (
                    <View key={i} style={s.poemBlank} />
                  ) : (
                    <Text key={i} style={s.poemLine}>
                      {line}
                    </Text>
                  )
                )}
              </View>
              <Text style={s.poemAttribution}>— {metadata.author}</Text>
            </Page>
          </React.Fragment>
        );
      })}

      {/* Colophon */}
      <Page size="A5" style={s.colophonPage}>
        <View style={s.colophonRule} />
        <Text style={s.colophonBio}>{metadata.bio}</Text>
        <Text style={s.colophonPub}>
          {metadata.publication} · {metadata.date} · {metadata.location}
        </Text>
        <Text style={s.colophonEpigraph}>
          "{metadata.epigraph.text}"
        </Text>
        <Text style={s.colophonAttribution}>
          — {metadata.epigraph.attribution}
        </Text>
      </Page>
    </Document>
  );
};

// ── Main ───────────────────────────────────────────────────────────

async function main() {
  const outPath = path.join(__dirname, '..', 'public', 'downloads', 'ekphrasis-collection.pdf');
  console.log('Generating PDF...');
  await renderToFile(<EkphrasisPDF />, outPath);
  console.log(`PDF written to ${outPath}`);
}

main().catch((err) => {
  console.error('PDF generation failed:', err);
  process.exit(1);
});
