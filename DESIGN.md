---
name: Tomas Kristjansson Portfolio
description: A printer's colour fan deck. Every brand identity is one coated swatch strip on a single brass rivet.
colors:
  ground: "#dfe2e5"
  stock: "#fbfbf9"
  ink: "#141414"
  rivet: "#b38b4d"
  ink-muted: "#5d5e5f"
  line: "#b2b5b7"
typography:
  display:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.6rem, 1.4rem + 5vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.9rem, 1.3rem + 2.4vw, 3.4rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 1rem + 1vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
    fontFeature: "\"tnum\" 1"
  label:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
    fontFeature: "\"tnum\" 1"
  strip-mark:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "calc(var(--w) * 0.17)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.04em"
  strip-title:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "calc(var(--w) * 0.085 + 2px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  strip-spec:
    fontFamily: "Familjen Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "min(13px, calc(var(--w) * 0.088))"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0.02em"
    fontFeature: "\"tnum\" 1"
rounded:
  corner: "3px"
  corner-lg: "4px"
  swatch-end: "18px"
  contact-end: "28px"
  case-end: "32px"
  strip-end: "calc(var(--w) / 2)"
  round-end: "999px"
spacing:
  pad: "clamp(18px, 2.6vw, 40px)"
  gap: "clamp(16px, 2vw, 28px)"
  header: "64px"
  header-mobile: "56px"
  section: "clamp(72px, 10vw, 152px)"
  case-part: "clamp(64px, 8vw, 128px)"
  strip-width: "clamp(136px, 11.4vw, 180px)"
components:
  site-header:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    height: "{spacing.header}"
    padding: "0 clamp(18px, 2.6vw, 40px)"
  strip:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.corner}"
    width: "{spacing.strip-width}"
    height: "min(calc(100svh - 112px), 700px, calc(var(--w) * 4))"
  strip-label:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    typography: "{typography.strip-spec}"
    padding: "12px clamp(10px, calc(var(--w) * .075), 14px) 12px"
  cover-strip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stock}"
    rounded: "{rounded.corner}"
    width: "{spacing.strip-width}"
  rivet:
    backgroundColor: "{colors.rivet}"
    rounded: "{rounded.round-end}"
    size: "22px"
  contact-block:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stock}"
    typography: "{typography.headline}"
    rounded: "{rounded.contact-end}"
    padding: "clamp(40px, 6vw, 88px) clamp(24px, 4vw, 64px)"
  case-strip:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
    rounded: "{rounded.case-end}"
    padding: "clamp(20px, 3vw, 40px) clamp(20px, 3vw, 40px) clamp(28px, 4vw, 52px)"
  swatch:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.swatch-end}"
    padding: "12px 14px 18px"
  specimen:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.corner}"
    padding: "22px 24px"
  next-strip:
    typography: "{typography.display}"
    rounded: "{rounded.corner-lg}"
    padding: "clamp(28px, 4vw, 48px) clamp(20px, 3vw, 40px) clamp(48px, 7vw, 96px)"
  placeholder:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.corner}"
---

# Design System: Tomas Kristjansson Portfolio

## Overview

**Creative North Star: "The Printer's Fan Deck"**

The portfolio is a colour fan deck lying on a pale grey table. Each brand identity is one coated-white swatch strip, held with every other strip on a single brass rivet and fanned open across the first screen. The name, scope, hex code and year are printed at the strip's outer end, where a fanned deck shows them; below that, the project's brand colour fills the strip as a full colour field carrying the mark and a row of palette chips. Two black cover strips bracket the deck: the front one introduces Tomas, the back one invites contact. Hovering a strip pulls it out of the fan and floods the whole page with that brand's colour, so the visitor is briefly standing inside the identity.

The site is the frame, never the work. Strip stock, ink and ground stay quiet and neutral so that the only saturated colour on any screen belongs to a project. Everything else follows from the physical object: case pages read as one strip opened up (colour field on top, spec block below, the palette shown again as swatch strips), and the "next project" link is the next strip rising from the bottom edge. It deliberately refuses the category default of a white thumbnail grid under a name and a tagline. There are no section numbers and no eyebrow labels; small printed spec lines in tabular figures do that job, as they would on a real swatch.

The four projects currently shown (Nordlys Kaffe, Fjord Arkitekter, Mosa Bageri, Hav Svømmeklub) are fictional placeholders. Their colours are content, not system tokens: a real project replaces them by setting its own `--brand` and `--brand-ink`.

**Key Characteristics:**
- One object, one rivet: the homepage's first screen is the fanned deck and nothing else besides a one-line header.
- Neutral material (cool-grey ground, coated-white stock, black ink, brass) so project colour is the only colour.
- Per-project brand colour fields with palette chips; black cover strips at both ends.
- Page-wide brand colour flood on hover or keyboard focus.
- Strip silhouette (square top, round end) repeated in the portrait, contact block, case strip and swatches.
- One self-hosted grotesk, tight and bold for names, regular with tabular figures for spec lines.

## Colors

A deliberately colourless house palette of table, paper, ink and brass, which exists so that each project's brand colour can own the screen.

### Neutral
- **Table Grey** (#dfe2e5): The ground the deck lies on; the default page background (`--ground`, applied through `--bg`). Cool and slightly blue so warm and cool brand colours both sit well on it.
- **Coated Stock** (#fbfbf9): Swatch strip paper. Strip label bands, the case strip, swatch cards, the type specimen and image placeholders. Never used as the page background.
- **Printed Ink** (#141414): All text on stock and ground, the cover strips, the contact block, selection highlight and the skip link background.
- **Muted Ink** (#5d5e5f): Secondary text such as spec headings, footer and the deck hint. Canonically `color-mix(in srgb, var(--fg) 64%, transparent)`, so it follows the page colour when the page floods; on stock the spec lines use the same mix at 68% of ink.
- **Rule** (#b2b5b7): Hairlines (1px) under the about specs and case subheads. Canonically `color-mix(in srgb, var(--fg) 22%, transparent)`, also flood-following.

### Tertiary
- **Brass Rivet** (#b38b4d): The rivet at the fan's pivot, with a darker ring mixed toward #3a2a12. Its only use; it is the one fixed warm note in the house palette.

### Project colour fields (content, set per project)
Each project strip, case page and next strip sets `--brand` (the colour field) and `--brand-ink` (text and marks on it). The palette chips repeat the identity's colours. Current placeholder values: Nordlys #c2410c on #fff7ed, Fjord #1e3a5f on #e9eef2, Mosa #f2c14e on #3b2416, Hav #0f766e on #ccfbf1.

### Named Rules
**The Only Colour Is The Work Rule.** The house palette has no accent. Any saturated colour on screen comes from a project's `--brand` or palette chips; the brass rivet is the only exception.

**The Flood Rule.** Hovering (mouse pointer only) or keyboard-focusing a project strip or the next strip sets the page's `--bg` to that `--brand` and `--fg` to its `--brand-ink`; leaving resets both. Cover strips never flood. Everything coloured from `--fg`, `--muted` or `--line` must stay legible on every brand colour, so `--brand-ink` is always chosen as a high-contrast pair.

## Typography

**Font:** Familjen Grotesk (variable, weights 400 to 700), self-hosted as two WOFF2 subsets (latin, latin-ext) with `font-display: swap` and a preload for the latin file; fallback Helvetica Neue, Arial, sans-serif. No third-party font CDN (GDPR). A slightly quirky, condensed-feeling grotesk: tight and bold it reads like a brand mark, regular it reads like a printed spec line.

Tabular figures (`font-variant-numeric: tabular-nums`) are on for the whole body so hex codes and years align like printed swatch data. Two weights only: 700 for names and headings, 400 for everything else. The fluid steps run roughly on a 1.5 ratio from body to display.

### Hierarchy
- **Display** (700, clamp(2.6rem, 1.4rem + 5vw, 6rem), line-height 0.95, -0.04em): The about headline (max 12ch, balanced), the case title, and the "Next: …" strip.
- **Headline** (700, clamp(1.9rem, 1.3rem + 2.4vw, 3.4rem), line-height 1, -0.035em): Case section headings (The brief, The idea…), the contact email, specimen samples.
- **Title** (400, clamp(1.25rem, 1rem + 1vw, 1.75rem), line-height 1.3 to 1.35, -0.01em): About bio (max 34ch), case lede (max 36ch), contact prompt.
- **Body** (400, 1.0625rem, line-height 1.45): Header, case body text (max 58ch), bold 700 for case subheads (Logo, Colour, Type) over a hairline.
- **Label** (400, 0.8125rem, line-height 1.45): About specs, case spec list, swatch info, footer, deck hint.
- **Strip type** scales with strip width `--w`: the project mark (700, w × 0.17, -0.04em), the strip title (700, w × 0.085 + 2px, -0.02em), and spec lines (400, min(13px, w × 0.088), +0.02em, nowrap). Cover titles use w × 0.13 at 700, -0.035em, line-height 0.98.

### Named Rules
**The Spec Line Rule.** Metadata is printed like swatch data: plain regular weight, small, tabular, often "HEX · YEAR" with a middle dot. It is never set as an uppercase tracked eyebrow above a heading.

## Layout

- **Page padding** `--pad` (clamp(18px, 2.6vw, 40px)) on both sides of every section; **gutter** `--gap` (clamp(16px, 2vw, 28px)).
- **Header:** one line, 64px high (56px on mobile), name left in bold, three plain links (Work, About, Contact) right. It is not sticky; `scroll-padding-top` equals the header height.
- **The deck:** fills `100svh` minus the header (min 520px), overflow hidden. Strips are absolutely positioned at the horizontal centre, 24px above the bottom; strip width clamp(136px, 11.4vw, 180px), strip height min(viewport minus header minus 48px, 700px, 4 × width). The pivot sits half a strip width above each strip's bottom, so the round end is concentric with the rivet. A muted deck hint ("4 identities · 2024–2026") sits bottom right.
- **Fan geometry (JS):** strips spread evenly between ±half the opening angle; the opening is as wide as the window allows so every outer end clears its neighbours and stays on screen, up to 104°.
- **Sections:** vertical padding clamp(72px, 10vw, 152px). About and case sections use a 12-column grid: about portrait spans 1–4 and text 6–12; case headings span 1–4 and body 6–12; the case label puts title and lede in 1–7 and the spec list in 9–12.
- **Case pages:** case strip inset by `--pad`, its colour field 16:7 (4:3 on mobile); case parts separated by clamp(64px, 8vw, 128px); galleries are 12-column with halves and full-width "wide" items; swatches in 4 columns (2 on mobile).
- **Breakpoint:** one, at 760px (`max-width: 760px` in CSS, `min-width: 761px` in JS).

### Mobile: the stacked deck
Below 761px the fan is held closed and read as a stack. Strips become full-width horizontal cards in a column, each overlapping the one above by 14px and tilted alternately -0.8° and +0.8°. The colour field takes the left 46%, the label band the right, minimum height 132px, corners 3px on the rivet side and 26px on the open end. Cover strips keep their position at the top and bottom of the stack with left-aligned text. The rivet and the deck hint are hidden, the fan animation does not run, and hover never moves strips (only focus floods). Grids collapse to one column; about specs go to two columns, the portrait to 64% width, contact links to a wrapping row.

## Elevation & Depth

Depth is physical and soft: paper strips lying on a table, lit from above. Shadows are ambient, low-opacity and pulled tight under the object with negative spread, in Printed Ink at 35–40% (rgba(20,20,20,…)). There are no hard offset shadows and no glows. Stacking order carries meaning in the deck: cover strips lie under all project strips (z 0), project strips stack left to right, and a pulled strip rises above all.

### Shadow Vocabulary
- **Strip** (`0 1px 1px rgba(20,20,20,.08), 0 14px 32px -12px rgba(20,20,20,.35)`): Every strip in the deck, project and cover alike.
- **Case strip** (`0 1px 1px rgba(20,20,20,.06), 0 24px 48px -28px rgba(20,20,20,.4)`): The opened strip at the top of a case page; larger and flatter.
- **Portrait** (`0 14px 32px -16px rgba(20,20,20,.35)`): The about portrait strip.
- **Swatch** (`0 10px 24px -16px rgba(20,20,20,.35)`): Palette swatch cards on case pages.
- **Rivet** (`0 1px 2px rgba(0,0,0,.35)`): The brass rivet head.
- **Chip edge** (`inset 0 0 0 1px` of `--brand-ink` at 35%): Keeps a palette chip visible when it matches the field colour.

## Shapes

The strip silhouette is the shape language: a nearly square top (3px) and a fully round end (half the strip width) where the rivet goes through. It recurs, scaled, across the site:
- Project and cover strips: 3px 3px, then `calc(var(--w) / 2)` at the bottom corners.
- About portrait: 3px top, 999px bottom, a swatch strip with a photo on it.
- Case strip: 4px top, 32px bottom. Contact block: 4px top, 28px bottom. Swatch cards: 3px top, 18px bottom.
- Next strip: 4px top, square bottom, because it rises from the page's lower edge.
- Mobile strips turn the silhouette sideways: 3px on the left, 26px on the right.
- Flat planes (placeholders, specimen, logo panels): 3px.
- Round only where physical: the rivet and the status dot.

Borders are rare: 1px hairlines in Rule colour, and a 1px dashed border on image placeholders. Palette chips are square.

## Components

### Site header
Quiet and typographic. Name in 700 at -0.02em, links in 400 with an underline that fades from transparent to `currentColor` over .2s on hover and stays on for `aria-current="page"`. Inherits `--fg`, so it recolours with the flood. On mobile it drops to 13px.

### Project strip (signature)
One identity on one coated strip. A link containing the white label band at the outer end (title, scope, spec line "HEX · YEAR") and the brand colour field below it with the mark (a stand-in wordmark, replaceable by an image) and a row of four palette chips (w × 0.1 squares, 3px apart). Hover with a mouse or keyboard focus pulls it 36px out along its own axis, pushes neighbours 6° aside, raises it above the deck and floods the page. Focus ring: 2px `--fg` outline at 3px offset.

### Cover strip
Black strip stock (Printed Ink, stock-coloured text) at each end of the deck, lying under the project strips. Front cover: "Tomas Kristjansson" as cover title, "Brand identities", "Graphic designer, Denmark" and a spec line with a small green status dot "Looking for an internship"; links to About. Back cover: "Your studio next?" / "Get in touch", text aligned to its visible right side; links to Contact. Covers pull out like strips but never flood.

### Rivet
A 22px brass disc with a 5px darker ring and a small shadow, centred on the pivot above every strip, above all strips (z 30), ignoring pointer events and hidden from assistive tech. Hidden on mobile.

### About
Portrait strip (placeholder until a real photo) left; display headline, two-paragraph bio at title size, and three spec columns (I do, I use, More) under a hairline, headed in muted regular label type.

### Contact block
A black card shaped like a cover strip: 4px top, 28px bottom corners, inset by `--pad`. Muted prompt "Looking for an intern?", the email at headline size with a subtle underline (`.u`: 1px, Rule colour, solid on hover), and Instagram / LinkedIn / Behance links right-aligned in label size (a wrapping row on mobile). All links are placeholders.

### Case strip
One strip opened up: the colour field at 16:7 with the mark centred (clamp(3rem, 11vw, 9rem)), then a stock label area with the display title, the lede, and a spec list (Client, Type, Year, Role, Scope, Code "TK 01 · HEX") in label size with muted terms.

### Case section
Headline left, body right on the 12-column grid, following Brief → Idea → System → In use → Result. Subheads (Logo, Colour, Type) are bold body-size text over a 1px rule. The logo pair shows the mark on brand colour and in brand colour on stock (4:3 panels).

### Swatch
A small swatch strip: 4:5 colour chip on top, stock info below with the colour name in bold body size and HEX and RGB lines in muted label size.

### Specimen
A stock panel of rows (14em meta column, sample column) separated by 12% ink hairlines: a bold headline sample and a regular text sample including Æ Ø Å.

### Gallery and placeholders
Galleries sit on the 12-column grid. Until real images exist, every image is a placeholder: coated stock, 1px dashed 22% ink border, 3px corners, a given aspect ratio, and its intended file size printed bottom-left in 12px muted text (for example "Mockup 1200×1500").

### Next strip
The next project's strip rising from the bottom: its own `--brand` field, "Next: Name →" at display size with an inline SVG arrow. It rests 24px low and rises to 0 over .6s on hover or focus; the arrow nudges .12em right; the page floods with that project's colour.

### Motion
- **Easing:** one curve, `cubic-bezier(.16, 1, .3, 1)` (`--ease-out`), for all movement.
- **Fan opening:** on load (desktop, motion allowed) the deck starts closed at 0° and every strip rotates to its place over .9s, staggered 45ms per strip.
- **Strip pull and spread:** the same .9s transform transition; the pulled strip lifts 36px and neighbours rotate 6° outward.
- **Page flood:** background and text colour transition over .6s.
- **Small feedback:** underlines .2s, next-strip rise .6s, arrow .4s.
- **Reduced motion:** under `prefers-reduced-motion: reduce` all transitions and animations are removed, smooth scrolling is off, and the fan is laid out directly in its open position. Hover and focus still pull strips and flood the page, instantly.

## Do's and Don'ts

### Do:
- **Do** keep the homepage's first screen to the header line and the fanned deck; the deck is the work index.
- **Do** add a project by adding one strip with its own `--brand`, `--brand-ink`, mark, four palette chips and a "HEX · YEAR" spec line; the JS recomputes the fan.
- **Do** keep house colours to Table Grey (#dfe2e5), Coated Stock (#fbfbf9), Printed Ink (#141414) and Brass Rivet (#b38b4d); let project colour be the only other colour.
- **Do** pair every `--brand` with a `--brand-ink` that reads clearly on it, because the whole page takes that pair during a flood.
- **Do** reuse the strip silhouette (3–4px top, round or large-radius end) for new framed objects.
- **Do** print metadata as small regular tabular spec lines.
- **Do** use the single `--ease-out` curve and keep every motion off under reduced motion.
- **Do** keep placeholder projects, links and copy clearly marked as placeholders; never present them as real clients or results.

### Don't:
- **Don't** replace the deck with a thumbnail grid, a hero tagline or a carousel.
- **Don't** add a house accent colour, gradients or a coloured background other than the flood.
- **Don't** add section numbers or uppercase tracked eyebrow labels above headings.
- **Don't** let cover strips cover a project strip or flood the page.
- **Don't** use hard offset shadows or glows; shadows stay soft, tight and ink-tinted.
- **Don't** load fonts from a third-party CDN or add a second typeface for the site itself.
- **Don't** trigger the flood or strip movement from touch pointers.
