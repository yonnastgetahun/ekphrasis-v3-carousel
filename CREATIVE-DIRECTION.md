# Ekphrasis V2 — Creative Direction by Mira

## Philosophy: "12 MOODS, ONE JOURNEY"

Each poem-artwork pair gets its own visual identity — unique color palette, typography treatment, layout, and animation style — while maintaining cohesion through shared structural patterns.

---

## Global Design System

### Base
- Dark background: `#0a0a0a`
- Transitions between sections use color washes that bleed into each other
- No UI chrome — the content IS the interface
- Mobile-first, thumb-paced scrolling

### Typography
- Titles: Playfair Display (bold, dramatic)
- Poems: Libre Baskerville (elegant, readable italic)
- Metadata: Source Sans 3 (clean, light)
- Per-section: override poem font-size, color, and weight based on mood

### Animation Patterns
- Each section can use: fade, slide, parallax, reveal, typewriter, or custom
- Artwork always appears before the poem
- Transitions between pairs should feel like moving through gallery rooms

---

## Per-Section Treatments

### 1. "Ode for a Free Child" — Fabrice Monterio, "Ngor #3" (M.I.A Gallery)
- **Mood:** Hopeful, opening, sunrise
- **Palette:** Warm amber `#D4A574` accent on dark
- **Layout:** Full-bleed image, poem centered below with generous space
- **Animation:** Slow fade-in, poem lines appear one by one with slight upward drift
- **Typography:** Larger font, lighter weight — airy and open

### 2. "Night in Five Parts" — Lynnette Yiadom-Boakye, "Trapsprung" (SAM)
- **Mood:** Rebellious, urgent, nocturnal
- **Palette:** Deep indigo `#2B2D42` background, cool white `#EDF2F4` text
- **Layout:** Image slightly off-center left, poem right-aligned
- **Animation:** Quick staggered reveal — lines appear in rapid succession
- **Typography:** Slightly condensed, medium weight — punchy

### 3. "Skin" — Robert Delaunay, "Rhythm No. 2" (SAM)
- **Mood:** Abstract, questioning, circular
- **Palette:** Prismatic — subtle rainbow gradient border around the artwork, text in soft lavender `#C8B6FF`
- **Layout:** Centered, symmetrical — mirrors the circular composition
- **Animation:** Rotation hint on artwork (very subtle 0.5deg), poem lines fade in from center outward
- **Typography:** Slightly spaced letters, ethereal feel

### 4. "Excavated" — Max Ernst, "Spring, The Redeemer and the Redeemed" (SAM)
- **Mood:** Surreal, romantic, dreamlike
- **Palette:** Deep emerald `#1B4332` background, gold `#FFD700` accents
- **Layout:** Artwork with thin gold border, poem below with stanza breaks emphasized
- **Animation:** Parallax — image moves slower than scroll, poem floats above
- **Typography:** Italic emphasized, slightly larger line-height for dreaminess

### 5. "Hive" — Marc Chagall, "Study for Aleko's Horse" (SAM)
- **Mood:** Dangerous, coastal, compressed
- **Palette:** Storm grey `#2D3436` background, electric blue `#0984E3` accents
- **Layout:** Image cropped tight, poem tight and compact
- **Animation:** Slide-in from left (coastal movement), abrupt stop
- **Typography:** Bold, compact, aggressive — matches the short, sharp lines

### 6. "To Follow the Logic of Your Death" — Adam Sorenson, "Corkscrew" (James Harris)
- **Mood:** THE title poem — mysterious, existential, pivotal
- **Palette:** Pure black `#000000` background, single warm amber `#E8A87C` for text
- **Layout:** Massive whitespace. Image centered, small. Poem below, each line its own moment
- **Animation:** Typewriter effect — each character appears individually, slow
- **Typography:** Largest poem text on the site. This is THE moment. Extra line-height

### 7. "Ojos" — Brandon Lattau, "Random composition 7-74" (James Harris)
- **Mood:** Cataloging, listing, loss of memory
- **Palette:** Faded parchment tint `#FAF3E0` background, dark sepia `#3E2723` text
- **Layout:** List-style — each line left-aligned, indented progressively
- **Animation:** Lines slide in from right one at a time, each slightly more indented
- **Typography:** Mix of weights — "The enthroned" bold, "the beguiled" light, alternating

### 8. "A Painter's Guide to Regret" — John Buck, "Arch of Constantine" (Greg Kucera)
- **Mood:** Monumental, ancient, philosophical
- **Palette:** Stone grey `#8D8D8D` on charcoal `#1A1A2E`, terracotta `#C1666B` accent
- **Layout:** Image large and imposing, poem small below — scale contrast
- **Animation:** Slow parallax scroll, poem appears as if carved into stone (no movement, just fade)
- **Typography:** Small caps for first words, classic serif treatment

### 9. "Confessional (for J.H.)" — Ross Palmer Beecher, "Peanuts Quilt" (Greg Kucera)
- **Mood:** Raw, desperate, open water
- **Palette:** Ocean navy `#1B2838` background, foam white `#F8F9FA` text
- **Layout:** Asymmetric — image tilted slightly (2deg), poem centered
- **Animation:** Wave-like motion — lines gently sway side to side on scroll
- **Typography:** Italic, slightly rough-edged feeling

### 10. "It Pays to Play" — Norman Lundin, "Tornado Weather" (Greg Kucera)
- **Mood:** Haunted, longest poem, building intensity
- **Palette:** Gradient background from dark `#0a0a0a` to deep purple `#1A0A2E` as you scroll through
- **Layout:** Image at top, poem fills a tall section — the longest piece needs room to breathe
- **Animation:** Each stanza separated by a beat. Lines fade in per-stanza, not per-line
- **Typography:** Starting small, growing larger with each stanza — building to climax

### 11. "An Artist's Guide to Playing God" — Cris Bruch, "Blind" (Greg Kucera)
- **Mood:** Liberation, defiance, the turning point
- **Palette:** Stark contrast — pure white `#FFFFFF` text on pure black `#000000`
- **Layout:** Minimal. Image centered. Three lines of poem centered. Nothing else
- **Animation:** All three lines appear simultaneously after a long pause
- **Typography:** Bold, declarative, slightly larger than surrounding poems

### 12. "A Glass House History" — Samantha Scherer, "From the Floorplains" (G. Gibson)
- **Mood:** Final word. Single line. Maximum weight
- **Palette:** Return to warm amber `#D4A574` from poem 1 — full circle
- **Layout:** Massive empty space. Single centered line. The period at the end of a sentence
- **Animation:** Long hold, then the single line fades in very slowly (3s duration)
- **Typography:** The largest text on the entire site. One line. One statement

---

## Gallery Transitions

Between gallery groups, use a room-transition effect:
- Current section fades to full black
- Gallery name appears centered, tracking-widest, uppercase
- Holds for a beat
- New section color palette bleeds in from edges

Gallery groups:
1. M.I.A Gallery (Poem 1)
2. Seattle Art Museum (Poems 2-5)
3. James Harris Gallery (Poems 6-7)
4. Greg Kucera Gallery (Poems 8-11)
5. G. Gibson Gallery (Poem 12)

---

## Opening Section
- Title: slow typewriter reveal on pure black
- Subtitle fades in below
- Scroll prompt: subtle breathing animation (line + chevron)
- Hold for at least 1 viewport of scroll before first artwork appears

## Closing Section
- Return to warmth
- Bio in elegant serif
- Publication details subdued
- Epigraph as final thought — Richard Kenney quote
- Fade to black on continued scroll
