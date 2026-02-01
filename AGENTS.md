# AGENTS.md — Ekphrasis Second Edition

## Project Context
Interactive scroll-driven poetry experience. 12 poem-artwork pairs from a 2014 Seattle art walk.

## Architecture Decisions
- Next.js App Router with static export (no server needed)
- GSAP ScrollTrigger for scroll-driven animations (industry standard, performant)
- Tailwind CSS for utility-first styling
- All content in `content/poems.ts` — single source of truth
- Images in `public/images/` — Next.js Image component for optimization

## Code Conventions
- TypeScript strict mode
- Components in `src/components/`
- Page in `src/app/page.tsx`
- Content data in `content/poems.ts`
- No external state management needed (static content)

## Known Constraints
- Images are gallery photographs (varying quality/aspect ratios) — use object-fit wisely
- Some poems are very short (1 line) — animation timing must still feel substantial
- Poem #10 (Tornado Weather) is the longest — spans 14 lines with stanza breaks
- The closing poem (#12) is a single line — powerful ending, don't over-animate

## Typography
- Poems: Cormorant Garamond (serif, elegant, publication-quality)
- Metadata (gallery names, artist names): Inter (clean sans-serif)
- Body text min 18px on mobile for readability

## Design Tokens
- Background: #0a0a0a
- Text primary: #e8e8e8
- Text muted: #666666
- Accent: #a0a0a0
