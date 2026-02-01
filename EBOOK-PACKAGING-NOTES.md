# Ekphrasis Ebook Packaging & Monetization Notes

**Date:** January 31, 2026
**Context:** Discussion between Yonnas, Groker, and GPAI response on packaging ekphrastic poetry for sale.

---

## The Core Question

How to package and sell downloadable ebooks of poetry that combines photography and text, using the interactive V3 carousel as the entry point.

## Classification

- **Technical term:** Ekphrastic digital collection / Fixed-Layout publication (GPAI)
- **Market term:** Illustrated poetry chapbook / art poetry book (Groker)
- Both needed — technical for production, market label for storefront

## Format Comparison

### PDF
- **Design fidelity:** 100% — embedded fonts, exact colors, pixel-perfect
- **Interactivity:** Page turns only, internal links, TOC bookmarks
- **Offline:** Works forever, no connection needed
- **Printable:** Yes
- **Carousel:** No — static document format, cannot contain swipeable interactive carousel
- **Best for:** The artifact/keepsake, print-ready version

### Fixed-Layout EPUB 3.0
- **Design fidelity:** ~80-90% — readers can override fonts, add UI chrome
- **Interactivity:** Limited JS support, varies wildly by reader
- **Offline:** Yes (downloaded file)
- **Printable:** Not really
- **Distribution:** Apple Books, Google Play Books (Kindle basically doesn't support fixed-layout)
- **Best for:** Ebook store distribution (phase 2 concern, not priority)

### PWA / Offline HTML Bundle
- **Design fidelity:** ~95-100% — browser rendering differences only
- **Interactivity:** Full — all carousel animations, swipe, transitions preserved
- **Offline:** Yes (service worker cache or local HTML files)
- **Printable:** No
- **Best for:** The interactive experience as an owned product

## Key Insight: Two Different Products

1. **The carousel** = the experience (immersive, emotional, interactive) — how people DISCOVER the work
2. **The PDF** = the artifact (keepsake, printable, archivable) — the thing they OWN
3. **The HTML bundle** = bridges both — interactive AND owned offline

Framing: "Experience the gallery walk. Then own the book."

## GPAI's Sales Funnel Architecture

```
Entry Point: Interactive Web Preview (Vercel)
    → User clicks "Buy Full Collection"
        → Redirect to Payment Gateway
            → Stripe / PayPal
                → Transaction Successful?
                    YES → Generate Unique Access Token
                        → Prepare ZIP File (EPUB/PDF)
                        → Send Automated Delivery Email
                        → User receives local files or authenticated offline access
                    NO → Display Payment Error
                        → Return to Web Preview
```

## Monetization Model: Freemium

- **Free tier:** V3 carousel on Vercel — first 4-6 poems as teaser
- **Paid tier:** Full collection in all formats
- **Conversion point:** CTA slide in carousel before/after closing

## Agreed Product Bundle (V4)

Sell as one package on Gumroad/LemonSqueezy ($10-15):

| What buyer gets | Format | Purpose |
|---|---|---|
| Private carousel link | Token-gated web URL | Full interactive experience, any device |
| Downloadable HTML bundle | ZIP file | Offline interactive version, owned forever |
| Print-ready PDF | PDF file | The book — reading, printing, archiving |

## Platform Options

- **Gumroad** — most popular for digital creators
- **LemonSqueezy** — modern alternative, good developer API
- **Itch.io** — indie/creative community, "pay what you want" culture (GPAI suggestion)
- **Payhip** — simple, low fees

## Design Fidelity by Format

| Element | PDF | EPUB | HTML Bundle | Web Carousel |
|---------|-----|------|-------------|-------------|
| EB Garamond fonts | Embedded, exact | Can be overridden | Bundled, exact | Loaded from Google |
| Cream/#F5F0E8 backgrounds | Pixel-perfect | Readers may add chrome | Preserved | Preserved |
| Typography scale | Exact sizes/line-heights | Approximate | Preserved | Preserved |
| Artwork placement | Fixed position | Varies by device | Preserved | Preserved |
| Animations | None | None | Full Framer Motion + Embla | Full |
| Overall fidelity | 100% | ~80-90% | ~95-100% | ~95-100% |

## Implementation Notes

- PDF can be generated programmatically from existing `content/poems.ts` data
- HTML bundle is essentially Next.js static export (`/out` folder) with relative asset paths
- Private carousel link = same V3 app with token-gated access
- Same source of truth drives all three outputs

## Future Considerations

- Print-on-demand physical book (Blurb, Lulu) — $25-35 tier
- Apple Books distribution via EPUB (phase 2)
- Multiple collections — this is volume 1, build a system that scales
- Artist/gallery links and bios as bonus content for paid version

## References

- GPAI response: `/Users/yonnasgetahun/Documents/ekphrasis /gpai-disucssion-20260131-tsk_1769904001866_dyf6gnb8.pdf`
- V3 carousel draft: https://ekphrasis-v3-carousel.vercel.app
- V3 creative direction: `CREATIVE-DIRECTION-V3-LITERARY.md`
