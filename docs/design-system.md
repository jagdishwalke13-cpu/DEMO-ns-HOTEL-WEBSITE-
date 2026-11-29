# ND Suites by Sagar — Design System (Phase 1)

## 1. Brand Visual Direction
A refined, contemporary boutique hotel aesthetic built on deep obsidian-black surfaces, warm charcoal layering, champagne-gold accents, and crisp high-contrast editorial typography.

### Design Principles
- **Restraint & Luxury:** Generous breathing room, crisp hairlines (`rgba(198, 154, 67, 0.22)`), and subtle hover transitions (`250ms–400ms cubic-bezier`).
- **Editorial Hierarchy:** High-contrast serif display headings (*Cormorant Garamond*) paired with clean modern geometric sans-serif body text (*Plus Jakarta Sans*).
- **Zero Visual Clutter:** Avoid excessive gold gradients, heavy drop shadows, neon glow, over-rounded cards, oversized decorative icons, or generic SaaS template layouts.

---

## 2. Colour Palette & CSS Tokens

| Role | Name | Hex | CSS Variable | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Primary Background | Primary Black | `#080808` | `--color-bg-primary` | Page canvas, hero base, header scrolled surface |
| Secondary Surface | Secondary Charcoal | `#252525` | `--color-bg-charcoal` | Elevated cards, feature panels, mobile drawer, inputs |
| Primary Accent | Champagne Gold | `#C69A43` | `--color-gold` | Primary CTAs, hairline accents, eyebrows, active focus |
| Hover / Highlight | Light Gold | `#E3C477` | `--color-gold-light` | Button hover states, subtle active indicators |
| Primary Text | Warm White | `#F5F1E8` | `--color-text-warm` | Body copy, secondary headings, navigation labels |
| High-Emphasis Text | Pure White | `#FFFFFF` | `--color-text-pure` | Hero display headline, crisp callouts, primary contrast |

### Derived Surface & Border Tokens (derived strictly from palette values)
- `--color-surface-elevated`: `#121212` (subtle intermediate dark band between `#080808` and `#252525`)
- `--color-border-subtle`: `rgba(245, 241, 232, 0.12)`
- `--color-border-gold`: `rgba(198, 154, 67, 0.35)`
- `--color-border-gold-strong`: `rgba(227, 196, 119, 0.65)`
- `--color-text-muted`: `rgba(245, 241, 232, 0.72)`
- `--color-overlay-hero`: Multi-stop dark vignette (`rgba(8, 8, 8, 0.78)` left/bottom/top edges softening to `rgba(8, 8, 8, 0.34)` over focal architecture).

---

## 3. Typography System

- **Display Serif (`--font-serif`):** `Cormorant Garamond` (weights 400, 500, 600, 700)
  - Hero Display (`h1`): `clamp(2.5rem, 5.2vw, 4.75rem)`, line-height `1.04`, letter-spacing `-0.015em`
  - Section Heading (`h2`): `clamp(2rem, 3.4vw, 3.125rem)`, line-height `1.12`, letter-spacing `-0.01em`
  - Card / Subsection Heading (`h3`): `clamp(1.375rem, 1.8vw, 1.75rem)`, line-height `1.2`
- **Body Sans (`--font-sans`):** `Plus Jakarta Sans` (weights 300, 400, 500, 600)
  - Lead Copy: `1.0625rem`–`1.1875rem` (`17px–19px`), line-height `1.65`
  - Body Copy: `0.9375rem`–`1rem` (`15px–16px`), line-height `1.65`
  - Eyebrow / Label: `0.75rem` (`12px`), uppercase, letter-spacing `0.24em`, font-weight `500`, color `--color-gold`
  - Navigation Link: `0.8125rem` (`13px`), uppercase, letter-spacing `0.14em`, font-weight `500`

---

## 4. Reusable Component Styles

- **Buttons (`.nd-btn`):** Sharp architectural radius (`2px`), minimum touch height `44px` (`48px` for primary hero CTAs), uppercase `0.75rem`–`0.8125rem` tracking `0.16em`.
  - `.nd-btn-primary`: Solid `--color-gold` background, `#080808` ink, transitions to `--color-gold-light` on hover.
  - `.nd-btn-secondary`: Transparent background with `1px solid var(--color-border-gold)`, `--color-text-warm` ink, transitions to gold border + subtle warm gold tint (`rgba(198, 154, 67, 0.1)`) on hover.
  - `.nd-btn-ghost`: Text-only with animated bottom hairline underline.
- **Room Cards (`.nd-card`):** `1px solid var(--color-border-subtle)`, background `#111111` / `#252525` subtle shift, `2px` architectural corners (never over-rounded), hover transitions border to `var(--color-border-gold)`.
- **Image Containers (`.nd-image-frame`):** Overflow-hidden architectural frame with `1px solid var(--color-border-subtle)` and controlled `scale(1.03)` image hover (disabled under `prefers-reduced-motion`).
- **Form Inputs (`.nd-input`):** `#121212` / `#252525` surface, `1px solid var(--color-border-subtle)`, `#F5F1E8` text, focus ring in `--color-gold`.

---

## 5. Layout, Spacing & Responsive Rules

- **Container Max Width:** `1320px` (`max-w-[1320px]`), horizontal padding: `20px` (`mobile`), `32px` (`tablet >= 768px`), `48px` (`desktop >= 1280px`).
- **Section Vertical Spacing (`.nd-section`):** `64px` (`mobile`), `88px` (`tablet`), `112px` (`desktop`).
- **Breakpoints Tested & Supported:**
  - Mobile: `360px`, `375px`, `390px`, `430px` (Portrait Hero Video `< 768px`, Hamburger Menu)
  - Tablet: `768px`, `1024px` (Landscape Hero Video `>= 768px`, responsive nav spacing)
  - Desktop: `1366px`, `1440px`, `1920px` (Full-bleed landscape composition, left-aligned hero copy)
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables ambient transitions and prevents automatic video playback, displaying the static WebP poster frame.
