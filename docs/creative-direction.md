# VERDANT: Creative Direction (Phase 1)

## 1. Reference study (inspiration only)
Reference: spyraverified.com (Japanese beauty e-commerce). What it does well, at the level of quality:
- The hero tells a product story, not just a slogan.
- Trust and proof sit close to the first scroll.
- Product shelves feel curated, with small editorial labels.
- A short quiz turns browsing into a personal match.

What VERDANT takes from this: the ambition and the storytelling discipline. Nothing else. No layout,
colour, type, component, animation or copy is borrowed. VERDANT is built around a different idea:
**a living interiors magazine you can shop from.**

## 2. Brand idea
"Bring your space to life." VERDANT treats plants as architecture: sculptural, placed with intent,
photographed in daylight. Every page reads like an issue of a slow-living interiors magazine,
with numbered sections ("N° 01"), figure captions ("Fig. 03, the reading corner"), and generous margins.

Voice: calm, warm, precise. Short sentences. Never pushy.

## 3. Logo
- Symbol: a single upright leaf whose midrib is cut as a "V" in negative space. Leaf = nature,
  V = VERDANT, the cut = craft. Works as a solid mark at 16px.
- Wordmark: "VERDANT" set in DM Serif Display, wide tracking (0.16em), like a magazine masthead.
- Favicon: lime leaf on a forest-green rounded square (SVG + PNG + apple-touch icon).

## 4. Colour (exact)
| Token | Hex | Role |
|---|---|---|
| canvas | #F7F8F1 | main background |
| forest | #183D32 | premium dark sections, primary buttons |
| lime | #C9EF70 | controlled accent: key CTAs, indicators, footer accents |
| mint | #D9EDE5 | selected backgrounds, quiz, chips |
| clay | #E9B99A | rare warm accent: badges, one decorative shape |
| ink | #192B24 | primary text |
| moss | #737D72 | secondary text |
| white | #FFFFFF | cards, inputs |

## 5. Type
- Headings: DM Serif Display, tight tracking (-0.01em to -0.02em), line-height 1.0 to 1.1, clamp() sizes.
- Body and UI: Manrope (variable), 15 to 18px, line-height 1.6.
- Eyebrows: Manrope 600, 11 to 12px, uppercase, tracking 0.18em.

## 6. Site architecture (clean URLs, no .html)
- `/` Home
- `/shop` Shop all, `/shop/indoor-plants`, `/shop/planters`, `/shop/plant-care`, `/shop/collections`
- `/product/:slug` Product detail
- `/plant-finder` Quiz
- `/our-story`, `/journal`, `/journal/:slug`, `/contact`
- `/cart`, `/wishlist`
- `/shipping-returns`, `/privacy-policy`, `/terms`

## 7. Homepage rhythm (light / dark alternation)
01 announcement (forest) > 02 hero (photo) > 03 intro (canvas) > 04 categories (canvas, asymmetric) >
05 bestsellers (white band) > 06 plant finder (mint) > 07 storytelling (photo expanding to full bleed) >
08 care journey (forest) > 09 editorial gallery (canvas) > 10 story (canvas + SVG) > 11 reviews (mint) >
12 community (canvas) > 13 newsletter (lime panel inside canvas) > 14 footer (forest)

## 8. Motion system
- Library split: GSAP + ScrollTrigger for scroll and entrance timelines. Motion (Framer) only for
  mount/unmount UI (cart drawer, menu, quiz steps, modals, route fades). No Lenis: native scrolling.
- Easing: `expo.out` for reveals, `power3.inOut` for clip-paths, 0.6s to 1.2s.
- Patterns: word-mask headline reveals, clip-path image reveals, staggered cards, light parallax,
  a scroll-pinned image that expands to full bleed, SVG lines that draw on scroll, a gently swaying leaf.
- `prefers-reduced-motion`: all GSAP motion runs inside `gsap.matchMedia`, so reduced-motion users
  get static, fully visible content. Mobile gets shorter distances and no pinning.

## 9. Image plan (ChatGPT image generation, individual images)
Shared style block appended to every prompt:
> Ultra-realistic commercial interior photography, natural daylight, soft natural shadows,
> calm architectural mood, warm off-white walls, pale oak and travertine, muted sage and forest-green
> palette, subtle warm clay accents, editorial art direction, shot on a full-frame camera, 35mm lens,
> realistic botanically correct plants, no people's faces, no text, no logos, no watermark, no border.

Product shots share: same seamless warm off-white (#F2F1EA) studio backdrop, soft daylight from left,
gentle floor shadow, 3/4 front angle at pot height, plant centred with space around it, 4:5 portrait.

| # | File | Purpose | Brief |
|---|---|---|---|
| 1 | hero/hero-sunlit-atrium | hero | double-height concrete and oak living space, sculptural olive tree and bird of paradise, low linen sofa, sunlight shafts |
| 2 | categories/indoor-plants | category | group of lush indoor plants on stepped travertine plinths by a window |
| 3 | categories/designer-planters | category | sculptural ceramic and stone planters, some empty, on oak shelf |
| 4 | categories/plant-care | category | brass mister, watering can, pruning shears, soil on linen, overhead |
| 5 | categories/botanical-gifts | category | wrapped plant gift with kraft paper, ribbon, care card (blank), small planter |
| 6 to 11 | products/* | product | Monstera, Olive tree, Bird of Paradise, Ficus Audrey, Ceramic Arc planter, Care kit |
| 12 | editorial/plant-finder | quiz | sunny window sill with three plants of different sizes |
| 13 | editorial/minimal-apartment | gallery | minimalist apartment, plants as sculpture |
| 14 | story/care-hands | care journey | hands repotting a plant on a workbench (hands only) |
| 15 | editorial/living-room | gallery | sunlit living room, large fiddle leaf and sofa |
| 16 | editorial/office | gallery | modern office with botanical styling |
| 17 | editorial/reading-corner | gallery | cozy reading corner, armchair, trailing pothos |
| 18 | story/greenhouse-studio | brand story | glasshouse studio with potting bench |
| 19 | story/cinematic-leaves | storytelling | full-width cinematic room with plants in morning light |
| 20 | community/* | community | six lifestyle scenes: bathroom ferns, kitchen herbs, bedroom, shelf, balcony door, entryway |
| 21 | products/* (extra) | catalog | further plants, planters and care items with the same product lighting |

Every generated image is downloaded, converted to WebP (two widths) and saved with a meaningful name.
If generation is unavailable, this is reported honestly and nothing is presented as generated.
