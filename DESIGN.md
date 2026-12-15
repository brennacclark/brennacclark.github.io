---
name: Brenna Clark
description: A warm, sunlit personal portfolio on textured paper.
colors:
  primary: "#FFB778"
  secondary: "#C3CB98"
  accent: "#B89BBD"
  ring-gold: "#FFD700"
  paper: "#FDF6EF"
  glow: "rgba(255, 165, 79, 0.1)"
  ink: "#000000"
  muted: "#808080"
  footer-text: "#C9BCAE"
  surface-dark: "#2B2622"
  on-dark: "#FFFFFF"
typography:
  brand:
    fontFamily: "Roboto, Helvetica, Arial, sans-serif"
    fontSize: "x-large"
    fontWeight: 900
  display:
    fontFamily: "Roboto, Helvetica, Arial, sans-serif"
    fontSize: "calc(1.375rem + 1.5vw)"
    fontWeight: 500
    lineHeight: 1.2
  headline:
    fontFamily: "Roboto, Helvetica, Arial, sans-serif"
    fontSize: "calc(1.325rem + 0.9vw)"
    fontWeight: 500
    lineHeight: 1.2
  title:
    fontFamily: "Roboto, Helvetica, Arial, sans-serif"
    fontSize: "calc(1.275rem + 0.3vw)"
    fontWeight: 500
    lineHeight: 1.2
  body-lead:
    fontFamily: "Roboto, Helvetica, Arial, sans-serif"
    fontSize: "larger"
    fontWeight: 700
  body:
    fontFamily: "Roboto, Helvetica, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  footer:
    fontFamily: "Roboto, Helvetica, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
rounded:
  card: "6px"
  circle: "50%"
spacing:
  xs: "5px"
  sm: "10px"
  md: "20px"
  section: "10vh"
components:
  project-card:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.card}"
  project-card-title:
    textColor: "{colors.primary}"
    typography: "{typography.title}"
  card-link:
    textColor: "{colors.primary}"
  card-link-hover:
    textColor: "{colors.muted}"
  toggle-button:
    textColor: "{colors.ink}"
    width: "120px"
    height: "40px"
  timeline-icon-work:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.ink}"
    rounded: "{rounded.circle}"
  timeline-icon-education:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.ink}"
    rounded: "{rounded.circle}"
  timeline-icon-milestone:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink}"
    rounded: "{rounded.circle}"
  footer:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.footer-text}"
    typography: "{typography.footer}"
---

# Design System: Brenna Clark

## Overview

**Creative North Star: "The Sunlit Studio"**

The site feels like a bright, friendly workspace you've been invited into. Every section sits on the same warm paper: a fine fractal-noise grain (`/noise.svg`) with a soft apricot glow that drifts down from the top of the page. Nothing is glossy or corporate; the texture and warmth say "made by a person", matching the first-person, playful voice in PRODUCT.md.

Over that paper, color is used sparingly and with meaning. Apricot is the studio's sunlight: standout milestones and accents on dark surfaces. Sage and plum appear mostly in the career timeline, where they code each entry by kind. Cards are light paper; a warm charcoal is kept for small accents (the primary buttons, the pressed filter chip) and the footer.

Surfaces stay flat at rest and lift only when touched, so the page reads calm and handmade while still responding to the visitor.

**Key Characteristics:**
- Warm textured paper (noise grain + apricot glow) behind every section, including the fixed header.
- Two families: Source Serif 4 (a calm, sturdy serif) for the name, section titles and timeline titles; Roboto for everything else.
- Warm but professional: the audience is mostly enterprise and financial software, so personality comes from the paper, the portrait and the voice, not from decoration.
- Color carries meaning: apricot = highlight/action, sage = work, plum = education.
- Flat surfaces that lift with a shadow on hover.
- A gold-ringed circular logo as the hero's signature mark.

## Colors

A warm, sunlit palette: apricot light on cream paper, with garden sage and dusty plum as quiet supporting codes.

### Primary
- **Primary / Apricot** (#FFB778): the site's highlight color. Icons on Surface Dark (the primary button's arrow) and award/milestone markers on the timeline. Variables: `--link-color`, `--timeline-award-color`.

### Secondary
- **Secondary / Sage** (#C3CB98): work and experience entries on the career timeline (icon background). Variable: `--timeline-work-color`.

### Tertiary
- **Accent / Plum** (#B89BBD, a dusty plum that stays warm beside sage and apricot): education and certification entries on the timeline (icon background). Variable: `--timeline-education-color`.

### Neutral
- **Paper** (#FDF6EF, approximate): the effective page color, built from white noise texture plus the **Glow** (rgba(255, 165, 79, 0.1)) gradient. Variables: `--background-image`, `--background-gradient-end`.
- **Ring Gold** (#FFD700): the 4px ring around the hero portrait only.
- **Ember** (#C76A1A, `--ember`): the short 2px rules beside kickers. 3.5:1 on paper, so it is for graphics only, never text.
- **Ink Soft** (#5B4636, `--ink-soft`): kickers, dates, organization lines and intros on paper (about 8:1).
- **Paper Card** (#FFFBF6, `--paper-card`): timeline cards and focus-area tags.
- **Hairline** (rgba(0, 0, 0, 0.12), `--hairline`): the timeline card outline.
- **Ink** (#000000): body text, brand name, nav items, icons, and the glyphs inside timeline icons (7.8–12.3:1 on Sage, Blue and Apricot). Variables: `--text-color`, `--brand-text-color`, `--bio-text-color`, `--icon-color`, `--timeline-icon-glyph-color`.
- **Muted** (#808080): hover states for links and icons, and badge text. Variables: `--hovered-link-color`, `--hovered-icon-color`, `--badge-color`.
- **Footer Text** (#C9BCAE, a warm gray): footer copy and link on Surface Dark (8:1); the link brightens to On Dark on hover. Variables: `--footer-text-color`, `--footer-link-hover-color`.
- **Surface Dark** (#2B2622, a warm charcoal, `--surface-dark`): the footer, the primary buttons and the pressed filter chip. Kept to small areas; large dark panels felt too heavy on the paper.
- **On Dark** (#FFFFFF): text on dark fills, and the footer link's hover and focus ring.

### Dark Mode
The same studio after sunset. Every color comes from a token in `App.css`; `[data-theme="dark"]` on `<html>` swaps the values, so components never test the theme themselves.
- **Paper** #1C1916 with its own faint grain (`noise-dark.svg`), **Paper Card** #26221E, **Sand** #332D28, **Ink** #F3ECE4, body text #E2D8CD, **Ink Soft** #C9B8A6. Lines and tints flip from black to white at the same strengths (`--hairline`, `--line-soft`, `--line`, `--line-medium`, `--line-strong`, `--hover-tint`).
- Primary buttons and the pressed chip invert to a cream fill with dark text and an Ember arrow (`--button-bg`, `--button-text`, `--button-accent`). The footer deepens to #141210 so it still reads as a band. The section divider follows Ink Soft to a soft tan.
- Timeline kind colors, apricot and the gold portrait ring keep their values and meanings.
- An inline script in `index.html` sets the theme before the page draws (the visitor's saved choice, otherwise `prefers-color-scheme`), so there is no flash. It also sets `data-bs-theme` so Bootstrap follows along.

### Named Rules
**The Meaningful Color Rule.** Sage, plum and apricot on the timeline each mean one thing (work, education, milestone). Never use them as decoration somewhere their meaning would be confused.

**The Apricot-on-Dark Rule.** Apricot is a light color (1.6:1 on paper). It is only legible on Surface Dark (8.8:1). Never set apricot text on the paper background.

## Typography

**Fonts:** Source Serif 4 (variable, optical sizes 8–60, weights 400–700, via the `.display-type` class and `--font-display`) for display text, and Roboto (300/400/500/700, `--font-body`) for everything else, both from Google Fonts. Font Awesome 6 (Free) provides iconography.

Source Serif 4 gives titles a polished, trustworthy voice suited to enterprise and financial work (Fraunces was tried first but read as too quirky); Roboto keeps running text clean and familiar.

### Hierarchy
- **Brand** (Source Serif 4 700, x-large): the "Brenna Clark" wordmark in the header.
- **Hero** (Source Serif 4 600, `clamp(2.5rem, 1.6rem + 3.6vw, 4.5rem)`, 1.05): "Hey, I'm Brenna!", the page's h1.
- **Kicker** (Roboto 500, 0.875rem, uppercase, 0.08em tracking, Ink Soft): the small line above each title, with a short Ember rule.
- **Section title** (Source Serif 4 600, `clamp(2.25rem, 1.6rem + 2.4vw, 3.5rem)`, 1.05): h2 section titles like "My Journey" and "My Projects".
- **Card title** (Source Serif 4 600, 1.3rem): timeline stop titles (h3). Project card titles (Source Serif 4 600, 1.5rem, Ink) are h3 too.
- **Body Lead** (400, 1.125rem, 1.65): the hero bio and About intro.
- **Body** (400, 1rem, 1.5): all running text; section intros are centered at `larger` size.

## Layout

- **Structure:** a single scrolling page with Home, About, Projects and Contact sections linked by smooth scrolling (react-scroll) from a fixed header.
- **Container:** content is capped at 1140px (hero, footer, header) or 1040px (timeline, projects); text blocks such as the About intro are centered at about 44rem with 1rem side padding.
- **Hero:** two columns (text, then portrait) in a 1140px grid, about 1.1 : 0.9, sized to its content (no full-screen minimum height). Stacks below 860px, portrait first.
- **Projects:** a two-up card grid (`md=5` columns, centered) that stacks on small screens; cards are equal height.
- **Rhythm:** one gap, `--section-gap` (`clamp(3rem, 2rem + 4vw, 5.5rem)`: about 48px on phones, 83px on a 1280px screen), separates every section, and a decorative divider sits in the middle of it: the original hand-drawn squiggle (a large tapered chevron between two small ones), drawn as inline SVG at min(24rem, 80%) wide and filled with `--divider-color` (Ink Soft, so soft brown in light mode and tan in dark). An earlier full-width black version was too heavy; a thin wave was too slight. Each section heading sits 2.5rem above its content. Sections, headings and the footer add no extra padding of their own, so gaps never stack.
- **Breakpoints:** 768px (custom hero stack) and Bootstrap `lg` 992px (nav collapses to a hamburger below it).

## Elevation & Depth

Flat at rest; depth appears only as hover feedback.

**Shadow Vocabulary:**
- **Hover lift** (`0 8px 16px 0 rgba(0, 0, 0, 0.4)`, `--box-shadow-color`): project cards on hover.

The header has `box-shadow: none` and shares the page's paper texture, so it reads as part of the page rather than a bar floating above it.

**The Lift-on-Touch Rule.** No resting shadows. A shadow means "this responds to you" and appears only on hover of interactive surfaces (buttons, project cards). Timeline cards are not interactive, so they never lift.

## Shapes

- Cards keep Bootstrap's default gently rounded corners (~6px).
- Circles are reserved for identity and milestones: the gold-ringed hero logo and the timeline icons.
- Badges are small pills (Bootstrap `bg-light` with muted text).
- Pills (999px) for buttons (2px Ink outline), filter chips (1px, 30% black) and focus-area tags (1px, 20% black).
- Timeline cards use 0.75rem corners, a Hairline outline and a 4px top bar in the kind color; timeline markers are circles with a Paper ring.

## Components

### Navigation
Quiet and integrated. A fixed Bootstrap navbar with the paper texture as its background, the bold "Brenna Clark" wordmark on the left and About / Projects / Contact links on the right in Ink with no underline, then a round theme switch (moon in light mode, sun in dark; a toggle button with `aria-pressed` and the name "Dark mode") that saves the choice in `localStorage`. Until a visitor picks, the site follows their device setting. Below 992px the links collapse to an Ink hamburger (Font Awesome `fa-bars`) that closes when a link is chosen; the theme switch stays visible beside it.

### Section Headings
`SectionHeading` gives every section the same opening: an uppercase Ink Soft kicker between two short Ember rules ("About", "Experience", "Selected work", "Contact"), a Source Serif 4 title, and an optional Ink Soft intro line. Centered, max 42rem wide.

### Buttons
Pills with a 2px outline, Roboto 700. **Primary** ("Get in touch"): Surface Dark fill, Paper text, Apricot arrow. **Ghost** ("About me", "View resume"): transparent with an Ink outline. On hover they rise 2px with the hover shadow; focus shows a 2px ring offset by 3px. In the hero and timeline they are native `<button>`s that scroll to their section; in Contact they are links.

### Project Cards
Light paper cards, matching the timeline, in a responsive grid (two columns from about 46rem, max 1040px). Each card is Paper Card with a Hairline outline and 0.9rem corners: a full-width 16:10 image on a sand (#EFE6DC) well with a Hairline below it (an optional phone image on small screens, and a crop position for tall shots), then an uppercase Ink Soft role · years line, a Source Serif 4 Ink title, a one-line summary from the résumé in #333, outlined tag pills, and an Ink "Visit … ↗" call to action. The title link is stretched over the whole card, so the card is one click target and one link (its name ends "(opens in a new tab)"). On hover the card rises 4px with the hover shadow and the image zooms slightly; keyboard focus draws a 3px Ink ring around the card. Entries live in `src/data/projects.js`.

### Tags
Small outlined pills on project cards (1px, 20% black, Ink text) naming the tech ("Angular", "Plaid", "Quality Assurance").

### Career Timeline (Signature Component)
"My Journey" runs along a thin vertical line (2px, 15% black): down the middle on wide screens (from 900px), with stops alternating sides and tucked together, and down the left edge on small screens. Each stop has a circular marker colored by kind (Sage = work, Blue = education/certification, Apricot = award or milestone) with an Ink Font Awesome glyph, a Paper ring and a visually hidden "Work" / "Education" / "Award" label. The card is Paper Card with a Hairline outline and a 4px top bar in the kind color; inside are an uppercase Ink Soft date, a Source Serif 4 h3 title, an italic Ink Soft organization line and the description.

Filter chips above the timeline (Everything, Work, Education, Awards, each with a dot in its kind color) use `aria-pressed`, and a polite live region announces how many stops are showing. The timeline always ends with "What's next": a transparent card with a 2px dashed outline (30% black), like a stop not yet filled in, with a matching dashed marker and a Primary "Get in touch" button to Contact. Stops fade up as they scroll into view, except under `prefers-reduced-motion`. Entries live in `src/data/timeline.js`.

### Contact
Under the section heading, three light link cards (Email, LinkedIn, GitHub), three across from 960px and stacked below that. Each card is Paper Card with a Hairline outline and 0.9rem corners: an Ink icon in a sand (#EFE6DC) circle, a bold label, and the address or handle in Ink Soft (addresses only break after the "@"). Cards lift on hover with the label underlined; focus draws a 3px Ink ring. Below them, a résumé bar in the same card style: a Source Serif 4 "Resume" title with "PDF, updated 2026", a Ghost "View resume" pill (new tab) and a Primary "Download resume" pill.

### Hero
Two columns on wide screens: text on the left (kicker "Front-end software engineer", the Source Serif 4 h1, focus-area tags, bio, then the Primary and Ghost buttons) and the portrait on the right. Focus-area tags, drawn from the résumé's skills ("Angular & TypeScript", "RxJS", "Ionic & Capacitor", "Enterprise platforms", "Internationalization (i18n)", "Accessibility", "Testing (Vitest, Jest, Cypress)", "UX design", "AI-assisted development"), are small Paper Card pills that wrap onto as many rows as they need. The portrait (`BrennaLogo.webp`, alt text "Illustrated portrait of Brenna") sits over a 4px Ring Gold circle with a soft Apricot glow behind it. Below 860px it stacks, portrait first, everything centered.

### Favicon
A "BC" monogram in Source Serif 4 Bold, Surface Dark (#2B2622) letters on an Apricot circle. The letters are converted to outlines, so the icon doesn't depend on the font loading. `favicon.svg` for modern browsers, `favicon.ico` (16/32/48) as a fallback, and a square 180px `apple-touch-icon.png` for home screens (iOS rounds the corners itself).

### Footer
One compact Surface Dark band (max 1140px, 1.75rem padding) with three items in Footer Text at 0.875rem: "© {year} Brenna Clark. All rights reserved.", "Created with curiosity, love, magic and tea", and an underlined "Browse the code on GitHub" link with a GitHub icon that brightens to On Dark on hover. Spread across one row on wide screens; stacked and centered below 760px.

## Do's and Don'ts

### Do:
- **Do** put every section on the shared paper background (`--background-image` + `--background-gradient-end`) rather than introducing new flat fills.
- **Do** use CSS variables from `:root` in `src/App.css` for color instead of hard-coded hex values in JSX.
- **Do** keep the timeline color code: Sage (#C3CB98) for work, Plum (#B89BBD) for education, Apricot (#FFB778) for milestones.
- **Do** keep shadows for hover feedback only (`0 8px 16px 0 rgba(0, 0, 0, 0.4)`).
- **Do** meet WCAG 2.1 AA (required by PRODUCT.md): text at least 4.5:1, icons and UI parts at least 3:1, visible keyboard focus.

### Don't:
- **Don't** set Apricot (#FFB778) text or icons on the paper background (1.6:1); use it only on Surface Dark.
- **Don't** put white text or glyphs on Sage or Apricot (1.7:1) or Blue (2.7:1); use Ink.
- **Don't** use Muted (#808080) for small text: it is 3.9:1 on Surface Dark and 3.7:1 on paper, both under AA. Use Footer Text (#C9BCAE) on dark; on paper, use Ink. Today's link and icon hover states still use Muted.
- **Don't** size text in viewport units (`vh`/`vw`); use rem so text follows zoom.
- **Don't** add resting drop shadows or glossy effects; the studio is flat and matte.
- **Don't** add a third typeface; Source Serif 4 is for display text only and Roboto does the rest.
- **Don't** set Ember text: it is for small graphic rules only.
- **Don't** add whimsical decoration (doodles, tilted stickers, spinning elements); keep it warm but professional.
