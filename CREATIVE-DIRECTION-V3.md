# Ekphrasis V3 — Creative Direction by Mira
## "ONE THUMB, TWELVE WORLDS"

---

## Design Philosophy

V3 transforms the ekphrastic experience from a **continuous scroll journey** into **discrete, swipeable moments**. Each card is a self-contained universe that the user enters, explores through a micro-interaction, then exits to discover the next.

### Core Principles

1. **Mobile-Native Intimacy** — Designed for one-handed portrait mode. The phone becomes a window into each artwork-poem pair.
2. **Controlled Pacing** — User swipes when ready. No auto-scroll. Respects contemplation time.
3. **Layered Revelation** — Within each card: artwork first, then a gesture reveals the poem. Two-beat experience per card.
4. **Spatial Metaphor** — Horizontal swipe feels like walking through gallery rooms. Each swipe = doorway to new world.
5. **Ambient Motion** — Cards breathe even when still. Subtle parallax, Ken Burns zoom, floating elements.
6. **Zero UI Chrome** — No visible nav, minimal progress indicators. Content is interface.

---

## Interaction Model

### Primary Navigation: Horizontal Swipe Carousel

**Gesture Mechanics:**
- **Swipe velocity threshold:** 300px/s triggers advance, slower returns to current
- **Drag distance threshold:** 40% of viewport width commits to next card
- **Spring physics:** `tension: 300, friction: 30` — snappy but smooth
- **Momentum:** High-velocity swipe can skip 1 card max (disable for production or enable for power users)
- **Edge behavior:** Rubber-band bounce at start/end, resistance increases exponentially

**Card Layout:**
- Full viewport per card (100vw × 100vh)
- No peeking — current card fills screen completely
- Safe area insets respected (notch, home indicator, dynamic island)
- Portrait lock conceptually (allow landscape but optimize for portrait)

**Touch Zones:**
- Full card is swipeable — no dead zones
- Vertical swipes within card trigger poem reveal (see micro-interactions)
- Tap zones for alternate reveal mechanics (see per-card treatments)

### Secondary Navigation: Micro-Interactions (Artwork → Poem Reveal)

Each card uses one of these reveal mechanics:

1. **Vertical Micro-Scroll** — Swipe up gently to peel poem layer over artwork
2. **Tap-and-Hold** — Long press (600ms) fades artwork to 20% opacity, poem fades in
3. **Double-Tap** — Quick double-tap toggles between artwork-only and poem-overlay
4. **Timed Reveal** — Auto-reveal after 3s dwell time (optional, per-card)
5. **Scrub-to-Reveal** — Horizontal drag within card reveals poem progressively
6. **Split View** — Artwork top half, poem bottom half, swipe up/down to shift ratio

### Tertiary Navigation: Progress & Jump

**Minimal Progress Indicator (Bottom Center):**
- 12 dots, 6px diameter, 12px spacing
- Current: `#FFFFFF` solid, 100% opacity
- Visited: `#FFFFFF` 40% opacity
- Unvisited: `#FFFFFF` 20% opacity
- Gallery grouping: subtle gap (16px) between gallery sets
- Auto-hide after 3s inactivity, reappear on swipe

**Jump Navigation (Optional):**
- Long-press on progress dots opens thumbnail grid (3×4)
- Each thumbnail shows artwork miniature + poem first line
- Tap to jump to that card
- Dismiss with downward swipe or tap outside

**Alternative: Gallery Name Indicator**
- Instead of dots, show current gallery name in small caps at bottom
- "M.I.A GALLERY" → "SEATTLE ART MUSEUM" → etc.
- Fades out after 2s

### Auto-Play Mode (Optional Feature)

Instagram Stories-style auto-advance:
- Thin progress bar at top (2px height, full width)
- 8s per card by default (configurable)
- Pause on touch-down
- Tap right-third to skip, left-third to go back
- Progress bar color matches card's accent palette
- Disable with settings toggle or swipe-down gesture

---

## Card Structure & Layout System

### Baseline Card Anatomy

```
┌─────────────────────────────────┐
│  Safe Area Top (notch)          │ 44px
├─────────────────────────────────┤
│                                 │
│                                 │
│         ARTWORK LAYER           │
│      (background or top)        │
│                                 │
│                                 │
├─────────────────────────────────┤
│                                 │
│         POEM LAYER              │
│    (overlay or revealed)        │
│                                 │
├─────────────────────────────────┤
│  Progress Dots / Gallery Name   │ 32px
│  Safe Area Bottom (home bar)    │ 34px
└─────────────────────────────────┘
```

**Content Safe Zone:**
- Top: `max(env(safe-area-inset-top), 44px)`
- Bottom: `max(env(safe-area-inset-bottom), 34px) + 32px` (progress area)
- Left/Right: `max(env(safe-area-inset-left/right), 20px)`

**Artwork Sizing:**
- Maintain aspect ratio
- `object-fit: contain` for artwork that needs breathing room
- `object-fit: cover` for artwork that can bleed
- Max-width: `min(100vw - 40px, 500px)` on mobile
- Centered horizontally and vertically (adjustable per card)

**Poem Typography:**
- Constrained to `min(90vw, 420px)` for readability
- Line-height: `1.6` minimum for mobile
- Padding: `24px` horizontal minimum

---

## Per-Card Creative Treatments

### Card 0: Opening Card (Title Hook)

**Visual:**
- Pure black background `#000000`
- Title: "To Follow the Logic of Your Death" in Playfair Display Bold, 42px, tracking -0.5px
- Subtitle: "Art Walk Verse 2" in Source Sans 3 Light, 16px, tracking 2px, uppercase
- Author: "Yonnas Getahun" below, 14px, 60% opacity
- Thin horizontal rule above and below title block (1px, `#FFFFFF` 20% opacity, 80px wide)

**Animation:**
- Title fades in letter-by-letter over 2s
- Subtitle and author fade in simultaneously after title completes
- Subtle breathing animation on title (scale 1.0 → 1.02 over 4s loop, `ease-in-out`)

**Interaction:**
- No poem reveal mechanic (no artwork)
- Swipe right to begin
- Optional: Tap anywhere to begin

**Ambient Motion:**
- Horizontal lines slowly expand outward (80px → 120px over 6s loop)

---

### Card 1: "Begin with a clap" — Fabrice Monterio, "Ngor #3" (M.I.A Gallery)

**Mood:** Hopeful opening, sunrise, new beginning

**Palette:**
- Background: Deep warm black `#0F0A08`
- Accent: Warm amber `#D4A574`
- Text: Off-white `#F5F1E8`

**Layout:**
- Artwork: Top 55% of screen, `object-fit: cover`, subtle vignette darkening edges
- Poem zone: Bottom 45%, centered

**Reveal Mechanic:** **Vertical Micro-Scroll**
- Artwork initially fills screen
- Swipe up gently: poem slides up from bottom like a theater curtain
- Poem background: gradient from `rgba(15,10,8,0)` to `rgba(15,10,8,0.95)`
- Each line fades in sequentially as scroll progresses

**Typography:**
- Poem: Libre Baskerville Italic, 20px, line-height 1.8
- First line larger: 24px, lighter weight

**Animation:**
- Ken Burns slow zoom on artwork: scale 1.0 → 1.08 over 20s
- Poem lines drift upward 10px on reveal

**Ambient Motion:**
- Subtle parallax on device tilt: artwork shifts 8px in direction of tilt

---

### Card 2: "A flurry of insurrection" — Lynnette Yiadom-Boakye, "Trapsprung" (SAM)

**GALLERY TRANSITION FIRST:**
```
┌─────────────────────────────────┐
│                                 │
│                                 │
│         SEATTLE ART             │
│           MUSEUM                │
│                                 │
│                                 │
└─────────────────────────────────┘
```
- Fade from Card 1's amber to deep indigo `#1A1B2E`
- Gallery name appears in Source Sans 3, 12px, tracking 3px, uppercase, centered
- Hold for 1s
- Fade to Card 2

**Mood:** Rebellious, nocturnal, urgent

**Palette:**
- Background: Deep indigo `#2B2D42`
- Accent: Cool electric blue `#8ECAE6`
- Text: Near-white `#EDF2F4`

**Layout:**
- Artwork: Left-aligned, 60% width, full height, portrait crop if needed
- Poem zone: Right 40%, vertically centered

**Reveal Mechanic:** **Double-Tap**
- Default: Artwork only, fills left side
- Double-tap anywhere: artwork dims to 30% opacity, poem fades in right side over 400ms
- Double-tap again: poem fades out, artwork returns to 100%

**Typography:**
- Poem: Libre Baskerville, 18px, line-height 1.65, right-aligned
- Stanza break: 20px gap
- Emphasis on "proclaim our beauty" — italic + slight size increase

**Animation:**
- Poem lines appear in rapid stagger: 80ms delay between each line

**Ambient Motion:**
- Artwork has subtle horizontal drift: 5px left-right over 8s loop

---

### Card 3: "Have I housed" — Robert Delaunay, "Rhythm No. 2" (SAM)

**Mood:** Abstract, questioning, circular rhythm

**Palette:**
- Background: Charcoal `#1C1C1C`
- Accent: Soft lavender `#C8B6FF`
- Secondary: Subtle rainbow gradient (barely visible, 5% opacity)
- Text: Pale lilac `#E6D9FF`

**Layout:**
- Artwork: Centered, circular composition respected, `object-fit: contain`
- Max-width: 85vw
- Poem zone: Below artwork, centered

**Reveal Mechanic:** **Timed Reveal**
- Artwork appears immediately
- After 2.5s dwell: poem fades in below
- User can also swipe up to force reveal earlier

**Typography:**
- Poem: Libre Baskerville Italic, 19px, line-height 1.7, centered
- Letter-spacing: 0.5px for ethereal feel

**Animation:**
- Artwork has very subtle rotation: 0deg → 1deg → 0deg over 12s loop (barely perceptible)
- Poem lines fade from center outward (middle line first, then above, then below)

**Ambient Motion:**
- Rainbow gradient border around artwork pulses opacity: 3% → 8% → 3% over 6s

---

### Card 4: "All the particulars" — Max Ernst, "Spring, Redeemer and Redeemed" (SAM)

**Mood:** Surreal, dreamlike, romantic decay

**Palette:**
- Background: Deep emerald `#1B4332`
- Accent: Antique gold `#D4AF37`
- Text: Cream `#F7EFE5`

**Layout:**
- Artwork: Centered, thin gold border (1px `#D4AF37`), 4px padding inside border
- Image sits in top 50% of screen
- Poem zone: Bottom 50%, with generous whitespace

**Reveal Mechanic:** **Parallax Scroll**
- Artwork layer scrolls slower (0.5x speed) than poem layer
- Swipe up: poem slides over artwork from bottom
- Artwork dims slightly (85% opacity) when poem is revealed
- Creates floating, dreamlike depth

**Typography:**
- Poem: Libre Baskerville Italic, 20px, line-height 1.9
- Stanza breaks: 28px gap
- Emphasized line "for a kiss": larger size (24px), different color (`#D4AF37`)

**Animation:**
- Poem stanzas fade in sequentially: 600ms delay between each stanza

**Ambient Motion:**
- Artwork has slow Ken Burns zoom + slight rotation: scale 1.0 → 1.06, rotate -0.5deg → 0.5deg over 18s

---

### Card 5: "Waiting in the cauldron" — Marc Chagall, "Study for Aleko's Horse" (SAM)

**Mood:** Dangerous, compressed, coastal tension

**Palette:**
- Background: Storm grey `#2D3436`
- Accent: Electric blue `#0984E3`
- Text: Bright cyan `#00D2FF`

**Layout:**
- Artwork: Tight crop, bleeds to edges (minimal 12px margin), dramatic framing
- Poem zone: Overlaid on bottom third of artwork

**Reveal Mechanic:** **Tap-and-Hold**
- Default: Artwork only, fills screen
- Tap and hold (600ms threshold): dark gradient rises from bottom, poem appears
- Release: poem fades out

**Typography:**
- Poem: Source Sans 3 Bold, 22px, line-height 1.5 (departure from serif — aggressive, modern)
- All uppercase for first line: "WAITING IN THE CAULDRON"
- Text-shadow for contrast: `0 2px 8px rgba(0,0,0,0.6)`

**Animation:**
- Abrupt slide-in from left on card enter (not gradual — matches "guns & pimps" energy)
- Poem lines appear all at once (no stagger)

**Ambient Motion:**
- None — this card is static and tense, no breathing allowed

---

### Card 6: "The internal workings" — Adam Sorenson, "Corkscrew" (James Harris)

**GALLERY TRANSITION:**
- Fade to black
- "JAMES HARRIS GALLERY" in white, holds 1s
- Fade to Card 6

**Mood:** **THE TITLE POEM** — mysterious, existential, pivotal moment

**Palette:**
- Background: Pure black `#000000`
- Accent: Warm amber `#E8A87C` (callback to opening)
- Text: Warm amber `#E8A87C`

**Layout:**
- Artwork: Centered, SMALL (max 40vw), surrounded by vast emptiness
- Poem zone: Below artwork, each line gets massive vertical space

**Reveal Mechanic:** **Typewriter Effect (Auto)**
- Artwork appears first, holds for 3s
- Then each word of the poem types out, one character at a time, 60ms per character
- Cursor blink after each line
- User cannot skip — they must witness the slow revelation

**Typography:**
- Poem: Playfair Display (title font), 28px, line-height 2.0 (LARGEST poem text)
- Each line centered
- Massive top/bottom padding between lines (48px)

**Animation:**
- Typewriter effect with blinking cursor `|`
- No other animation — stillness emphasizes weight

**Ambient Motion:**
- Subtle glow pulse on artwork: drop-shadow from `rgba(232,168,124,0.2)` to `rgba(232,168,124,0.4)` over 5s

---

### Card 7: "The enthroned, the beguiled" — Brandon Lattau, "Random composition 7-74" (James Harris)

**Mood:** Cataloging, memory loss, fragmented listing

**Palette:**
- Background: Faded parchment `#FAF3E0`
- Accent: Dark sepia `#3E2723`
- Text: Dark brown `#4A2C2A`

**Layout:**
- Artwork: Top-right corner, 45% width, slightly tilted (-3deg)
- Poem zone: Left-aligned, starts from top, fills remaining space

**Reveal Mechanic:** **Scrub-to-Reveal**
- Drag horizontally anywhere on screen
- Drag right: poem reveals progressively (each line slides in from left)
- Drag left: poem hides progressively
- Position determines how many lines are visible (6 lines total, each gets 16.6% of drag range)

**Typography:**
- Poem: Libre Baskerville, 17px, line-height 1.7
- Each couplet alternates weight: first line bold, second line light
- Progressive indentation: first line 0px, third line 20px, fifth line 40px

**Animation:**
- Lines slide in from right, each slightly more indented, creating staircase effect

**Ambient Motion:**
- Parchment background has subtle paper texture overlay that drifts slowly

---

### Card 8: "To dust away the spectacle" — John Buck, "Arch of Constantine" (Greg Kucera)

**GALLERY TRANSITION:**
- Fade to black
- "GREG KUCERA GALLERY" appears
- Hold 1s
- Fade to Card 8

**Mood:** Monumental, ancient, philosophical weight

**Palette:**
- Background: Charcoal `#1A1A2E`
- Accent: Terracotta `#C1666B`
- Text: Stone grey `#C5C6C7`

**Layout:**
- Artwork: Large and imposing, top 65%, slight letterbox bars (black bars 8px top/bottom)
- Poem zone: Bottom 35%, small text creates scale contrast

**Reveal Mechanic:** **Vertical Micro-Scroll (Slow)**
- Swipe up slowly to reveal poem
- Poem fades in as if emerging from stone (no slide, just opacity change)
- Requires deliberate gesture — no accidental reveals

**Typography:**
- Poem: Libre Baskerville, 16px (intentionally smaller), line-height 1.8
- First word of each line in small caps: "TO dust", "TO get", "AND the"
- Centered alignment

**Animation:**
- Poem appears carved-in effect: text-shadow creates depth `0 1px 0 rgba(0,0,0,0.8), 0 -1px 0 rgba(255,255,255,0.1)`
- No motion animation — static like stone

**Ambient Motion:**
- Slow parallax on device tilt: artwork shifts but poem stays fixed (creates depth)

---

### Card 9: "Open sea warfare!" — Ross Palmer Beecher, "Peanuts Quilt" (Greg Kucera)

**Mood:** Raw, desperate, open water, financial anxiety

**Palette:**
- Background: Ocean navy `#1B2838`
- Accent: Foam white `#F8F9FA`
- Secondary: Deep sea blue `#0A1929`

**Layout:**
- Artwork: Centered but tilted slightly (2.5deg clockwise), 70% width
- Poem zone: Bottom, centered, overlaid with semi-transparent dark bar

**Reveal Mechanic:** **Double-Tap**
- Artwork visible by default
- Double-tap: dark wave rises from bottom, poem appears on top
- Text animates with wave-like sway

**Typography:**
- Poem: Libre Baskerville Italic, 19px, line-height 1.7
- Centered, white text with subtle drop-shadow for ocean contrast

**Animation:**
- Wave-like motion on poem lines: each line sways left-right on sine wave, offset from each other
- Sway: `translateX(-3px → 3px)` over 3s, each line 300ms out of phase

**Ambient Motion:**
- Artwork gently rocks: rotate -1deg → 1deg over 5s
- Background has subtle gradient shift simulating water movement

---

### Card 10: "The widow and her flair" — Norman Lundin, "Tornado Weather" (Greg Kucera)

**Mood:** Haunted, longest poem (13 lines), building intensity, ominous

**Palette:**
- Background: Gradient from dark `#0A0A0A` top to deep purple `#1A0A2E` bottom
- Accent: Muted violet `#6A4C93`
- Text: Pale lavender `#D5CADD`

**Layout:**
- Artwork: Top 40%, wide and atmospheric
- Poem zone: Bottom 60% (tallest poem section), scrollable if needed on small screens

**Reveal Mechanic:** **Split View**
- Default: 50/50 split (artwork top, poem bottom)
- Swipe up: ratio shifts to 20/80 (more poem)
- Swipe down: ratio shifts to 80/20 (more artwork)
- Dynamic vertical divider line (1px `#6A4C93`)

**Typography:**
- Poem: Libre Baskerville, starts at 17px, increases 1px per stanza
- Final stanza: 20px (largest)
- Line-height: 1.75
- Stanza breaks: 24px gap

**Animation:**
- Stanzas fade in sequentially as user scrolls within poem zone
- Each stanza fades in over 800ms

**Ambient Motion:**
- Gradient background slowly shifts: purple intensity pulses subtly
- Artwork has slow Ken Burns zoom: scale 1.0 → 1.05 over 16s

---

### Card 11: "You no longer have to follow" — Cris Bruch, "Blind" (Greg Kucera)

**Mood:** Liberation, defiance, the turning point, stark clarity

**Palette:**
- Background: Pure black `#000000`
- Accent: None
- Text: Pure white `#FFFFFF`

**Layout:**
- Artwork: Centered, moderate size (60vw max-width)
- Poem zone: Below, centered, minimal

**Reveal Mechanic:** **Long Pause Auto-Reveal**
- Artwork appears
- User must wait 4s (longest wait time)
- Then all three lines appear simultaneously in a flash (150ms fade)
- Cannot be skipped — forces contemplation

**Typography:**
- Poem: Playfair Display Bold (title font), 26px, line-height 1.8
- Stark white on black
- All three lines centered, no stagger

**Animation:**
- All three lines appear simultaneously with quick fade (not gradual)
- No other animation

**Ambient Motion:**
- None — pure stillness, maximum weight

---

### Card 12: "All your predilections will remain" — Samantha Scherer, "From the Floorplains" (G. Gibson)

**GALLERY TRANSITION:**
- Fade to black
- "G. GIBSON GALLERY" appears
- Hold 1s
- Fade to Card 12

**Mood:** Final word, single line, full circle, maximum weight

**Palette:**
- Background: Return to warm amber glow `#1A1410` with `#D4A574` tint (callback to Card 1)
- Accent: Warm amber `#D4A574`
- Text: Cream `#F5F1E8`

**Layout:**
- Artwork: Top 45%, centered, softly lit
- Poem zone: Bottom 55%, nearly all empty space except single line

**Reveal Mechanic:** **Timed Slow Reveal**
- Artwork appears
- Long hold (5s)
- Single line fades in extremely slowly (3s duration, `ease-in-out`)
- Period at end appears 500ms after last word

**Typography:**
- Poem: Playfair Display, 32px (LARGEST single line), line-height 1.5
- Centered
- Letter-spacing: 1px for gravitas

**Animation:**
- Extremely slow fade-in: opacity 0 → 1 over 3s
- Period appears last with subtle scale animation: scale 0 → 1.2 → 1 over 300ms

**Ambient Motion:**
- Warm glow pulses behind text: subtle radial gradient from `rgba(212,165,116,0.1)` to `rgba(212,165,116,0.3)` over 6s

---

### Card 13: Closing Card (Reflection)

**Visual:**
- Gradient background: warm amber `#1A1410` fading to black `#000000`
- Bio section: "Yonnas Getahun is a poet, curator and lover of art."
- Publication metadata: "Published in The Monarch Review, July 6, 2014"
- Epigraph section:
  - Quote: "The answer isn't poetry, but rather language"
  - Attribution: "— Richard Kenney"

**Layout:**
- Bio centered, Source Sans 3, 16px, 60% opacity
- Metadata below, 13px, 40% opacity
- Epigraph at bottom third, Libre Baskerville Italic, 18px, 80% opacity
- Thin horizontal rule above epigraph (60px wide, centered)

**Animation:**
- All elements fade in sequentially: bio → metadata → epigraph (1s delay between)

**Interaction:**
- Swipe left: returns to Card 1 (loop)
- Swipe down: dismisses experience (fade to black)

**Ambient Motion:**
- Gradient slowly fades further toward black over 12s

---

## Gallery Transition Design (Between Groups)

### Transition Sequence

When swiping from one gallery to the next:

1. **Current card fades to black** (300ms, `ease-out`)
2. **Gallery name appears** centered, fades in (400ms, `ease-in-out`)
   - Source Sans 3, 14px, tracking 4px, uppercase
   - Color: `#FFFFFF` 80% opacity
3. **Hold for 1200ms** — beat of silence
4. **Gallery name fades out** (300ms)
5. **Next card's color palette bleeds in from edges** (600ms, radial gradient)
6. **Next card content appears** (400ms)

Total transition: ~2.6s

### Gallery Name Positioning
- Centered horizontally and vertically
- Optional: Show gallery count "(1 of 5)"

### Skip Transition
- If user swipes rapidly (velocity > 800px/s), skip transition and go straight to next card

---

## Typography System

### Font Stack

```css
--font-title: 'Playfair Display', Georgia, serif;
--font-poem: 'Libre Baskerville', Baskerville, serif;
--font-meta: 'Source Sans 3', -apple-system, sans-serif;
```

### Mobile Type Scale

```css
--text-xs: 13px;   /* metadata, captions */
--text-sm: 16px;   /* body, small poems */
--text-base: 18px; /* standard poem size */
--text-lg: 20px;   /* emphasized poem lines */
--text-xl: 24px;   /* important moments */
--text-2xl: 28px;  /* title poem (Card 6) */
--text-3xl: 32px;  /* final line (Card 12) */
--text-4xl: 42px;  /* opening title */
```

### Line Height

```css
--leading-tight: 1.5;
--leading-normal: 1.65;
--leading-relaxed: 1.8;
--leading-loose: 2.0;
```

### Per-Card Font Overrides

- **Card 5** (Chagall): Source Sans 3 Bold (departure from serif)
- **Cards 6, 11, 12**: Playfair Display (title font for weight)
- All others: Libre Baskerville Italic as default

---

## Color System

### Core Palette

```css
/* Backgrounds */
--bg-black: #000000;
--bg-warm-black: #0F0A08;
--bg-charcoal: #1A1A2E;
--bg-indigo: #2B2D42;
--bg-grey: #1C1C1C;
--bg-emerald: #1B4332;
--bg-storm: #2D3436;
--bg-navy: #1B2838;
--bg-parchment: #FAF3E0;

/* Accents */
--accent-amber: #D4A574;
--accent-gold: #D4AF37;
--accent-blue: #8ECAE6;
--accent-lavender: #C8B6FF;
--accent-cyan: #00D2FF;
--accent-terracotta: #C1666B;
--accent-violet: #6A4C93;

/* Text */
--text-white: #FFFFFF;
--text-cream: #F5F1E8;
--text-grey: #C5C6C7;
--text-lavender: #D5CADD;
```

### Gradient Recipes

```css
/* Poem reveal gradients */
--gradient-bottom-fade: linear-gradient(0deg,
  rgba(0,0,0,0.95) 0%,
  rgba(0,0,0,0.7) 50%,
  rgba(0,0,0,0) 100%);

/* Gallery transition gradient */
--gradient-radial-bleed: radial-gradient(circle,
  [next-card-color] 0%,
  #000000 100%);

/* Card 10 background gradient */
--gradient-haunted: linear-gradient(180deg,
  #0A0A0A 0%,
  #1A0A2E 100%);
```

---

## Animation & Motion Specification

### Spring Physics Constants

```javascript
const SPRING_CONFIG = {
  card_swipe: { tension: 300, friction: 30 },
  poem_reveal: { tension: 200, friction: 25 },
  gentle_float: { tension: 120, friction: 20 }
};
```

### Easing Curves

```css
--ease-smooth: cubic-bezier(0.4, 0.0, 0.2, 1);
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
--ease-soft: cubic-bezier(0.25, 0.46, 0.45, 0.94);
```

### Animation Durations

```css
--duration-instant: 150ms;
--duration-fast: 300ms;
--duration-normal: 400ms;
--duration-slow: 600ms;
--duration-very-slow: 1000ms;
```

### Ambient Motion Patterns

#### Ken Burns Zoom
```css
@keyframes kenBurns {
  0% { transform: scale(1.0); }
  100% { transform: scale(1.08); }
}
/* Apply: animation: kenBurns 20s ease-in-out infinite alternate; */
```

#### Gentle Sway
```css
@keyframes sway {
  0% { transform: translateX(-3px); }
  50% { transform: translateX(3px); }
  100% { transform: translateX(-3px); }
}
/* Apply: animation: sway 3s ease-in-out infinite; */
```

#### Breathing Scale
```css
@keyframes breathe {
  0%, 100% { transform: scale(1.0); }
  50% { transform: scale(1.02); }
}
/* Apply: animation: breathe 4s ease-in-out infinite; */
```

#### Pulse Glow
```css
@keyframes pulseGlow {
  0%, 100% { opacity: 0.2; }
  50% { opacity: 0.4; }
}
/* Apply on pseudo-element with glow effect */
```

### Device Orientation Parallax

```javascript
// Tilt phone = artwork shifts
window.addEventListener('deviceorientation', (e) => {
  const { beta, gamma } = e; // beta: front-back, gamma: left-right
  const xShift = gamma * 0.5; // Max 8px shift
  const yShift = beta * 0.5;
  artwork.style.transform = `translate(${xShift}px, ${yShift}px)`;
});
```

**Use on:**
- Card 1, Card 3, Card 8 (subtle tilt parallax)
- Disable if `deviceorientation` not supported or user prefers reduced motion

---

## Mobile-Specific Considerations

### Safe Areas (iOS/Android)

```css
.card {
  padding-top: max(env(safe-area-inset-top), 44px);
  padding-bottom: max(env(safe-area-inset-bottom), 34px);
  padding-left: env(safe-area-inset-left, 20px);
  padding-right: env(safe-area-inset-right, 20px);
}
```

### Touch Targets

- Minimum: 44×44px (Apple HIG standard)
- Progress dots: 44px hit area even if visual is 6px
- Swipe zones: Full card is swipeable (no dead zones)

### Performance Optimization

- **60fps minimum** on iPhone 12 / Pixel 5 equivalent
- Use `will-change: transform` on animated elements
- Use `transform` and `opacity` only (GPU-accelerated)
- Avoid animating `left`, `top`, `width`, `height`
- Use `translate3d(0,0,0)` to force GPU compositing
- Lazy load artwork images (load current + adjacent cards only)
- Compress images: WebP format, max 1200px width for mobile

### Gesture Conflicts

- Vertical scroll within card triggers poem reveal
- Horizontal swipe triggers card navigation
- Disambiguate: If first 50ms of drag is >60% horizontal, treat as card swipe; if >60% vertical, treat as poem reveal

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
  /* Disable Ken Burns, sway, parallax */
}
```

### Dark Mode (Native)

All cards are already designed for dark mode (OLED-friendly). Pure blacks use `#000000` for true OLED pixel-off.

### Haptic Feedback (iOS)

```javascript
// On card swipe completion
if (window.navigator.vibrate) {
  window.navigator.vibrate(10); // Light tap
}

// On poem reveal
if (window.navigator.vibrate) {
  window.navigator.vibrate([5, 50, 5]); // Double tap pattern
}
```

**Disable option:** Provide settings toggle for users who dislike haptics

---

## Desktop Fallback Specification

### Layout Adaptation

- **Aspect ratio:** 9:16 card (iPhone-like) centered on screen
- **Max width:** 480px
- **Background:** Soft vignette around card to create phone-in-browser effect
- **Padding:** 60px around card

### Navigation

- **Arrow keys:** Left/Right to navigate cards
- **Mouse wheel:** Horizontal scroll (map vertical wheel to horizontal navigation)
- **Click zones:** Left-third = previous, right-third = next, middle-third = poem reveal
- **Keyboard shortcuts:**
  - `Space` = reveal poem
  - `Esc` = hide poem
  - `Home` = first card
  - `End` = last card
  - `1-9` = jump to card 1-9

### Hover States

- Progress dots enlarge slightly on hover (6px → 8px)
- Artwork dims slightly on hover (95% opacity) to hint at interactivity
- Cursor changes to `pointer` on clickable zones

### Poem Reveal on Desktop

- Click or `Space` key triggers reveal
- Hover on poem zone shows subtle "click to reveal" hint on first card

### Desktop-Specific Animations

- Disable device orientation parallax (no tilt sensor)
- Keep Ken Burns zoom, sway, breathing animations
- Cursor-based parallax alternative: artwork shifts based on mouse position within card

```javascript
card.addEventListener('mousemove', (e) => {
  const { offsetX, offsetY } = e;
  const xShift = (offsetX - card.offsetWidth / 2) * 0.02;
  const yShift = (offsetY - card.offsetHeight / 2) * 0.02;
  artwork.style.transform = `translate(${xShift}px, ${yShift}px)`;
});
```

---

## Technical Recommendations for Implementation

### Framework

- **React** or **Svelte** for component architecture
- **Framer Motion** for spring physics and gesture handling
- **React Spring** alternative for animation
- **Swiper.js** as carousel foundation (customize heavily)

### Gesture Library

- **Framer Motion `useDrag`** for swipe gestures
- **Hammer.js** alternative for multi-touch gestures
- **use-gesture** (React hook library) for advanced gesture handling

### Image Optimization

- **Next.js Image** component with automatic WebP conversion
- **Sharp** for server-side image processing
- **srcset** with 1x, 2x, 3x variants for retina displays

### State Management

- **Zustand** or **Jotai** for minimal global state (current card index, visited cards, settings)
- **URL params** for deep linking: `/card/6` jumps to Card 6

### Performance Monitoring

- **Lighthouse** CI to enforce 90+ performance score
- **FPS meter** in dev mode to catch dropped frames
- **Bundle size budget:** < 200KB initial JS, < 1MB total assets per card

### Deployment

- **Vercel** or **Netlify** for edge deployment
- **CDN** for images (Cloudinary, Imgix, or Vercel Image Optimization)

### Accessibility

- **Keyboard navigation** fully supported (see desktop spec)
- **Screen reader:** Announce card number and poem title on swipe
- **Focus management:** Trap focus within current card
- **ARIA labels:** `role="region"` on each card, `aria-label="Card 1 of 12: Ode for a Free Child"`

---

## Auto-Play Mode Specification (Optional)

### Activation

- Settings toggle in opening card
- Or: Long-press on progress dots to enter auto-play

### Behavior

- Thin progress bar at top (2px height, full width, matches card accent color)
- 8s per card (configurable in settings: 5s / 8s / 12s options)
- Pause on touch-down anywhere
- Resume on touch-up
- Tap right-third of screen: skip to next card immediately
- Tap left-third of screen: go back to previous card
- Swipe down: exit auto-play mode

### Progress Bar Animation

```css
.progress-bar {
  position: fixed;
  top: 0;
  left: 0;
  height: 2px;
  background: var(--accent-color);
  transform-origin: left;
  animation: progressFill 8s linear;
}

@keyframes progressFill {
  0% { transform: scaleX(0); }
  100% { transform: scaleX(1); }
}
```

### Auto-Play and Poem Reveals

- In auto-play mode, poem auto-reveals after 3s (before card advance)
- User can still manually reveal earlier by tapping

---

## Settings & Preferences (Optional)

If implementing a settings panel:

- **Auto-play:** On/Off, duration (5s/8s/12s)
- **Haptic feedback:** On/Off
- **Ambient motion:** On/Off (disables Ken Burns, sway, parallax)
- **Progress indicator:** Dots / Gallery name / None
- **Poem reveal:** Manual / Auto-timed / Hybrid

Access via long-press on opening card title or settings icon in closing card.

---

## Final Notes for Ralph

### Implementation Priority

1. Core carousel with spring physics
2. Basic artwork display per card
3. Single poem reveal mechanic (start with vertical micro-scroll, simplest)
4. Gallery transitions
5. Per-card unique reveal mechanics
6. Ambient motion & animations
7. Device orientation parallax
8. Auto-play mode
9. Settings panel

### Testing Checklist

- [ ] Swipe velocity threshold feels natural (not too sensitive, not too sluggish)
- [ ] Card snap-to feels satisfying (spring physics tuned)
- [ ] Poem reveals are intuitive (user discovers without instruction)
- [ ] No accidental swipes (vertical vs horizontal disambiguation works)
- [ ] 60fps on iPhone 12 / Pixel 5 (no dropped frames)
- [ ] Safe areas respected on iPhone 14 Pro (Dynamic Island), iPhone 15 (notch), Android (hole-punch)
- [ ] Haptic feedback feels good (not annoying)
- [ ] Desktop fallback works (keyboard nav, mouse wheel, click zones)
- [ ] Images load fast (WebP, lazy load, compressed)
- [ ] Screen reader announces card changes
- [ ] Reduced motion preference respected

### Design Flexibility

- Per-card colors, fonts, animations are **suggestions** — adjust based on implementation constraints
- If a reveal mechanic is too complex, **simplify** or use alternate mechanic
- Gallery transitions can be **shortened** if 2.6s feels too slow in practice
- Progress indicator can be **hidden entirely** for minimalist version

### Collaboration

- **Mira (me) will review in Chrome DevTools** once deployed
- Expect iteration on animation timings, colors, spacing
- The "vibe" matters more than pixel-perfect adherence to spec

---

**End of Creative Direction V3**

*Designed by Mira, 2026-01-31*
*For Yonnas Getahun's "To Follow the Logic of Your Death (Art Walk Verse 2)"*
*V3: Instagram Carousel Edition*
