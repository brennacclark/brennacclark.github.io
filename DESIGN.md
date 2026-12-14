---
name: Brenna Clark
description: A warm, sunlit personal portfolio on textured paper.
colors:
  primary: "#FFB778"
  secondary: "#C3CB98"
  accent: "#6BA3D6"
  ring-gold: "#FFD700"
  paper: "#FDF6EF"
  glow: "rgba(255, 165, 79, 0.1)"
  ink: "#000000"
  muted: "#808080"
  footer-text: "#ADB5BD"
  surface-dark: "#212529"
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

Over that paper, colour is used sparingly and with meaning. Apricot is the studio's sunlight: links, project titles and standout milestones. Sage and blue appear mostly in the career timeline, where they code each entry by kind. Dark cards and the footer act like framed pieces pinned up in the studio, giving project work a gallery feel against the light paper.

Surfaces stay flat at rest and lift only when touched, so the page reads calm and handmade while still responding to the visitor.

**Key Characteristics:**
- Warm textured paper (noise grain + apricot glow) behind every section, including the fixed header.
- One sans family (Roboto) throughout; friendliness comes from colour and voice, not from type novelty.
- Colour carries meaning: apricot = highlight/action, sage = work, blue = education.
- Flat surfaces that lift with a shadow on hover.
- A gold-ringed circular logo as the hero's signature mark.

## Colors

A warm, sunlit palette: apricot light on cream paper, with garden sage and sky blue as quiet supporting codes.

### Primary
- **Primary / Apricot** (#FFB778): the site's highlight colour. Project card titles, links inside dark cards, and award/milestone icons on the timeline. Variables: `--link-color`, `--timeline-award-color`.

### Secondary
- **Secondary / Sage** (#C3CB98): work and experience entries on the career timeline (icon background). Variable: `--timeline-work-color`.

### Tertiary
- **Accent / Blue** (#6BA3D6): education and certification entries on the timeline (icon background). Variable: `--timeline-education-color`.

### Neutral
- **Paper** (#FDF6EF, approximate): the effective page colour, built from white noise texture plus the **Glow** (rgba(255, 165, 79, 0.1)) gradient. Variables: `--background-image`, `--background-gradient-end`.
- **Ring Gold** (#FFD700): the 4px ring around the hero logo only.
- **Ink** (#000000): body text, brand name, nav items, icons, and the glyphs inside timeline icons (7.8–12.3:1 on Sage, Blue and Apricot). Variables: `--text-color`, `--brand-text-color`, `--bio-text-color`, `--icon-color`, `--timeline-icon-glyph-color`.
- **Muted** (#808080): hover states for links and icons, and badge text. Variables: `--hovered-link-color`, `--hovered-icon-color`, `--badge-color`.
- **Footer Text** (#ADB5BD): footer copy and link on Surface Dark (7.4:1); the link brightens to On Dark on hover. Variables: `--footer-text-color`, `--footer-link-hover-color`.
- **Surface Dark** (#212529): project cards and footer (Bootstrap `bg-dark`).
- **On Dark** (#FFFFFF): text on dark fills, and the footer link's hover and focus ring.

### Named Rules
**The Meaningful Colour Rule.** Sage, blue and apricot on the timeline each mean one thing (work, education, milestone). Never use them as decoration somewhere their meaning would be confused.

**The Apricot-on-Dark Rule.** Apricot is a light colour (1.6:1 on paper). It is only legible on Surface Dark (9:1). Never set apricot text on the paper background.

## Typography

**Font:** Roboto (300/400/500/700 from Google Fonts), falling back to Helvetica, Arial, sans-serif. Material Icons and Font Awesome provide iconography.

One family does all the work: clean, neutral, and familiar, so the warm palette and voice carry the personality.

### Hierarchy
- **Brand** (900 "bolder", x-large): the "Brenna Clark" wordmark in the header.
- **Display** (500, Bootstrap h1 `calc(1.375rem + 1.5vw)`, 1.2): section titles like "My Projects" and "Contact Me".
- **Headline** (500, Bootstrap h2/h3): the hero greeting "Hey, I'm Brenna!" and "My Journey".
- **Title** (500, Bootstrap h4): project card titles and timeline entry titles; timeline subtitles (h5) are italic.
- **Body Lead** (700, larger): the hero bio paragraph, centered.
- **Body** (400, 1rem, 1.5): all running text; section intros are centered at `larger` size.

## Layout

- **Structure:** a single scrolling page with Home, About, Projects and Contact sections linked by smooth scrolling (react-scroll) from a fixed header.
- **Container:** Bootstrap `.container` capped at 1140px. Text-heavy blocks are centered (`col-md-10 offset-md-1`, or 15vw side padding for the bio).
- **Hero:** two columns (text, then logo) with `space-around`, padded `15vh 15vw 5vh`. Stacks vertically at ≤768px, where the logo grows to 80vw.
- **Projects:** a two-up card grid (`md=5` columns, centered) that stacks on small screens; cards are equal height.
- **Rhythm:** sections are separated by a decorative `spacer.svg` divider at 50% scale; inside sections, spacing uses viewport units (`10vh`, `4vh`) and small fixed steps (5/10/20px).
- **Breakpoints:** 768px (custom hero stack) and Bootstrap `lg` 992px (nav collapses to a hamburger below it).

## Elevation & Depth

Flat at rest; depth appears only as hover feedback.

**Shadow Vocabulary:**
- **Hover lift** (`0 8px 16px 0 rgba(0, 0, 0, 0.4)`, `--box-shadow-color`): project cards on hover.

The header has `box-shadow: none` and shares the page's paper texture, so it reads as part of the page rather than a bar floating above it.

**The Lift-on-Touch Rule.** No resting shadows. A shadow means "this responds to you" and appears only on hover of interactive surfaces.

## Shapes

- Cards keep Bootstrap's default gently rounded corners (~6px).
- Circles are reserved for identity and milestones: the gold-ringed hero logo and the timeline icons.
- Badges are small pills (Bootstrap `bg-light` with muted text).
- No other borders; the gold ring (4px solid) is the only decorative stroke.

## Components

### Navigation
Quiet and integrated. A fixed Bootstrap navbar with the paper texture as its background, the bold "Brenna Clark" wordmark on the left and About / Projects / Contact links on the right in Ink with no underline. It collapses to a black hamburger (Font Awesome `fa-bars`) below 992px and closes when a link is chosen.

### Buttons (Toggle Buttons)
Plain and functional. MUI `ToggleButton`s are used both as the hero's calls to action ("My story", "Resume", fixed 120×40px) and as the résumé switcher on Contact (Software Developer / UX Designer, an exclusive `ToggleButtonGroup`). They keep MUI defaults: thin grey outline, selected state tinted.

### Project Cards
Framed pieces on the studio wall. Dark (`bg="dark"`) cards with an apricot centered title, a 25vh cover image (`object-fit: cover`), light pill badges for tech/skills, and one apricot link to the live work, repo or file. Links turn Muted and underline on hover; the whole card lifts with the hover shadow.

### Badges
Small light pills (`bg="light"`) with Muted text naming the tech or status ("React", "Figma", "Coming Soon!").

### Career Timeline (Signature Component)
The "My Journey" story. A vertical alternating timeline (react-vertical-timeline-component) where each entry has a date, an h4 title, an italic h5 organisation line, and a short paragraph. Circular icons are colour-coded: Sage = work, Blue = education/certification, Apricot = award or milestone, each with a centred Ink Font Awesome glyph (1.125rem, 1.75rem from 1170px) and a visually hidden "Work" / "Education" / "Award" label. Kinds are defined once in `timelineKind` in `CareerTimeline.jsx`; entries spread `{...timelineKind.work}` instead of inline styles. Entries animate in on scroll, except under `prefers-reduced-motion`, where they show immediately.

### Contact Links
Large (48px) black Font Awesome icons for Email, LinkedIn and GitHub, each with a `title`, turning Muted on hover. A 48px download icon sits next to the résumé toggle, above a full-width SVG preview of the chosen résumé.

### Hero Logo
The signature mark: `BrennaLogo.png` layered over a 4px Ring Gold circle, both sized in viewport units (35–40vw, 80vw on mobile) and centered.

### Footer
A dark band with three centered lines in small Footer Text (0.875rem): copyright, the "Created with 💡 Curiosity, 💜 Love, 🌟 Magic, and ☕ Tea" line, and an underlined link to the site's source. Decorative emoji are `aria-hidden` so screen readers hear the words only.

## Do's and Don'ts

### Do:
- **Do** put every section on the shared paper background (`--background-image` + `--background-gradient-end`) rather than introducing new flat fills.
- **Do** use CSS variables from `:root` in `src/App.css` for colour instead of hard-coded hex values in JSX.
- **Do** keep the timeline colour code: Sage (#C3CB98) for work, Blue (#6BA3D6) for education, Apricot (#FFB778) for milestones.
- **Do** keep shadows for hover feedback only (`0 8px 16px 0 rgba(0, 0, 0, 0.4)`).
- **Do** meet WCAG 2.1 AA (required by PRODUCT.md): text at least 4.5:1, icons and UI parts at least 3:1, visible keyboard focus.

### Don't:
- **Don't** set Apricot (#FFB778) text or icons on the paper background (1.6:1); use it only on Surface Dark.
- **Don't** put white text or glyphs on Sage or Apricot (1.7:1) or Blue (2.7:1); use Ink.
- **Don't** use Muted (#808080) for small text: it is 3.9:1 on Surface Dark and 3.7:1 on paper, both under AA. Use Footer Text (#ADB5BD) on dark; on paper, use Ink. Today's link and icon hover states still use Muted.
- **Don't** size text in viewport units (`vh`/`vw`); use rem so text follows zoom.
- **Don't** add resting drop shadows or glossy effects; the studio is flat and matte.
- **Don't** introduce a second typeface without a deliberate typography decision; Roboto is the whole system today.
