# Ekphrasis Second Edition — Interactive Poetry Experience

## Overview

An interactive, scroll-driven web experience presenting Yonnas Getahun's 2014 ekphrastic poetry collection "To Follow the Logic of Your Death (Art Walk Verse 2)", originally published in The Monarch Review on July 6, 2014.

12 poems written in response to 12 artworks encountered during a Seattle art walk across 5 galleries. The digital experience recreates the feeling of walking through those galleries — artwork first, then the poem arrives.

## Tech Stack

- Next.js 15 (App Router, static export)
- GSAP + ScrollTrigger for scroll-driven animations
- Tailwind CSS v4 for layout and typography
- Google Fonts (Cormorant Garamond for poems, Inter for metadata)
- Vercel hosting (static export via `next export`)

## Design Principles

1. **Dark theme** — near-black backgrounds (#0a0a0a), gallery atmosphere
2. **Art first, poem second** — artwork fills viewport, scroll reveals poem
3. **Scroll = pace** — user's thumb controls the tempo
4. **No chrome** — no nav bars, progress indicators, or share buttons during the experience
5. **Mobile-first** — portrait, one-handed, thumb-paced
6. **Typography is publication-quality** — variable fonts, careful line-height, centered verse

## User Stories

### US-001: Project Scaffolding
**Priority:** 1
**Acceptance Criteria:**
- [ ] Next.js app created with App Router
- [ ] Tailwind CSS configured with dark theme
- [ ] GSAP + ScrollTrigger installed
- [ ] Google Fonts loaded (Cormorant Garamond, Inter)
- [ ] Static export configured for Vercel
- [ ] `npm run build` succeeds

### US-002: Content Data Structure
**Priority:** 1
**Acceptance Criteria:**
- [ ] All 12 poem-artwork pairs stored in a data file
- [ ] Each entry has: id, poemTitle, poemText (with line breaks), artistName, artworkTitle, galleryName, imagePath
- [ ] Poem text matches PDF exactly (line breaks, spelling preserved)
- [ ] Images referenced from public/images/

### US-003: Opening Section
**Priority:** 2
**Acceptance Criteria:**
- [ ] Dark screen on load
- [ ] Title "To Follow the Logic of Your Death" fades in
- [ ] Subtitle "Art Walk Verse 2" and author name appear
- [ ] Subtle scroll prompt (animated line or chevron)
- [ ] Context line: "Seattle, 2014 — Five galleries, twelve poems"

### US-004: Artwork Section (per pair)
**Priority:** 2
**Acceptance Criteria:**
- [ ] Artwork image fills viewport (object-fit cover or contain based on aspect ratio)
- [ ] Image lazy-loaded with blur placeholder
- [ ] Image pinned during scroll (stays visible while poem reveals)
- [ ] On mobile: image takes full width, portrait-optimized

### US-005: Poem Reveal Animation
**Priority:** 2
**Acceptance Criteria:**
- [ ] Poem text appears line-by-line (or stanza-by-stanza) as user scrolls
- [ ] Text overlays artwork with dark gradient backdrop, OR appears on own dark panel below
- [ ] Gallery attribution appears subtly (small caps, muted color)
- [ ] Artist name and artwork title shown
- [ ] Typography: Cormorant Garamond, centered, generous line-height

### US-006: Gallery Transitions
**Priority:** 3
**Acceptance Criteria:**
- [ ] Between poem-artwork pairs, a brief dark "breath" section
- [ ] Gallery name appears when transitioning between galleries (5 galleries total)
- [ ] Smooth opacity transitions between sections

### US-007: Closing Section
**Priority:** 3
**Acceptance Criteria:**
- [ ] After the 12th pair, a reflection/closing space
- [ ] Bio text: "Yonnas Getahun is a poet, curator and lover of art."
- [ ] Original publication credit: The Monarch Review, July 6, 2014
- [ ] Epigraph: "The answer isn't poetry, but rather language — Richard Kenney"

### US-008: Mobile Experience
**Priority:** 2
**Acceptance Criteria:**
- [ ] Pure vertical scroll, no horizontal swipes required
- [ ] Touch-friendly — no hover states needed for functionality
- [ ] Images scale correctly on all phone sizes
- [ ] Text readable without zooming (min 18px body)
- [ ] Smooth 60fps scroll performance

### US-009: Desktop Experience
**Priority:** 3
**Acceptance Criteria:**
- [ ] Wider layouts for larger screens
- [ ] Artwork and poem can sit side-by-side on wide viewports
- [ ] Max content width capped (~1200px) for readability
- [ ] Mouse scroll and keyboard navigation work

### US-010: Vercel Deployment
**Priority:** 1
**Acceptance Criteria:**
- [ ] `vercel.json` configured if needed
- [ ] Static export builds successfully
- [ ] Deploys to Vercel without errors
- [ ] All images load correctly on deployed site
- [ ] Performance: Lighthouse score > 90

## The 12 Pairs (Gallery Walk Order)

| # | Artist | Artwork | Gallery | Poem Lines |
|---|--------|---------|---------|------------|
| 1 | Fabrice Monterio | Ngor #3 | M.I.A Gallery | 3 |
| 2 | Lynnette Yiadom-Boakye | Trapsprung | Seattle Art Museum | 6 |
| 3 | Robert Delaunay | Rhythm No. 2 | SAM | 5 |
| 4 | Max Ernst | Spring, The Redeemer and the Redeemed | SAM | 6 |
| 5 | Marc Chagall | Study for Aleko's Horse | SAM | 3 |
| 6 | Adam Sorenson | Corkscrew | James Harris Gallery | 3 |
| 7 | Brandon Lattau | Random composition 7-74 | James Harris Gallery | 5 |
| 8 | John Buck | Arch of Constantine | Greg Kucera Gallery | 3 |
| 9 | Ross Palmer Beecher | Peanuts Quilt | Greg Kucera Gallery | 4 |
| 10 | Norman Lundin | Tornado Weather | Greg Kucera Gallery | 9 |
| 11 | Cris Bruch | Blind | Greg Kucera Gallery | 3 |
| 12 | Samantha Scherer | From the Floorplains series | G. Gibson Gallery | 1 |
