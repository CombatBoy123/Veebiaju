# Design System — Warm Grid

A light, warm design system blending two references:
- **Imperium Acquisition** (start.imperiumacquisition.com) — warm off-white grid background, brown ink text, burnt-orange CTAs.
- **FGSX** (fgsx.co.uk) — violet accent for labels/badges, green success marks, monospace section eyebrows, Sora headings.

Overall feel: clean, friendly, high-trust, conversion-focused. Light page on a faint squared "graph paper" background, white cards, one loud orange action per screen.

---

## 1. Colors

### Backgrounds & lines
| Token | Hex | Use |
|---|---|---|
| `--bg` | `#FBF8F6` | Page background (warm off-white, under the grid) |
| `--grid-line` | `rgba(26, 20, 16, 0.055)` | Grid lines on the page background |
| `--card` | `#FFFFFF` | Cards, panels, pills on the grid |
| `--border` | `#EFE2D7` | Card borders, dividers (warm beige) |

### Text
| Token | Hex | Use |
|---|---|---|
| `--ink` | `#1A1410` | Headings, strong text |
| `--body` | `#4A443F` | Body copy |
| `--muted` | `#8A7D74` | Captions, meta text, review counts |

### Primary — orange (Imperium)
| Token | Hex | Use |
|---|---|---|
| `--primary` | `#EE6A1A` | Main CTA buttons, highlight word in hero headline |
| `--primary-dark` | `#C2510F` | Button hover, orange text at small sizes |
| `--primary-bright` | `#FF7D2E` | Hover glow on CTA (sparingly) |
| `--primary-tint` | `#FDEEE4` | Soft orange highlight backgrounds |
| `--gold` | `#E0A13A` | Star ratings, small accents |

### Secondary — violet & green (FGSX)
| Token | Hex | Use |
|---|---|---|
| `--violet` | `#5B4CE0` | Section eyebrows, links, featured-card outline |
| `--violet-strong` | `#3F32B8` | Text on violet tint |
| `--violet-tint` | `#EFEDFE` | Badge backgrounds ("CORE SERVICE") |
| `--success` | `#14965F` | Checkmarks |
| `--success-ink` | `#0E6B44` | Text on success tint |
| `--success-tint` | `#E3F8EF` | Benefit pill backgrounds |

### Color rules
- Orange is for **the one action you want clicked**. Don't use it for decoration or secondary buttons.
- Violet is the supporting accent: eyebrows, badges, links, the featured card outline. Never on the main CTA.
- Text on a tinted background uses the darkest shade of that same color (e.g. `#0E6B44` on `#E3F8EF`), never black.
- Large orange text in headlines can use `#EE6A1A`; small orange text uses `#C2510F` for contrast.

---

## 2. Background (squared grid)

The page background is a warm off-white with a faint square grid, like graph paper.

```css
body {
  background-color: #FBF8F6;
  background-image:
    linear-gradient(rgba(26, 20, 16, 0.055) 1px, transparent 1px),
    linear-gradient(90deg, rgba(26, 20, 16, 0.055) 1px, transparent 1px);
  background-size: 46px 46px;
}
```

- Squares ≈ 46px. Lines are barely visible — the grid should be felt, not seen.
- Cards sit on top in solid white so they lift off the grid.

---

## 3. Typography

| Role | Font | Weight | Notes |
|---|---|---|---|
| Headings | **Sora** (fallback Inter) | 600–700 | Tight line-height (1.15–1.25), slight negative tracking |
| Body | **Inter** | 400–500 | Line-height 1.6 |
| Eyebrows / labels | **Geist Mono** | 500 | UPPERCASE, letter-spacing 0.1em, 11–12px, violet |
| Editorial accent (optional) | **Instrument Serif** | 400 italic | One word or phrase for emphasis |

Scale (desktop): Hero 48–56px · H2 32–36px · H3 20px · Body 16–18px · Small 13–14px · Eyebrow 11px.

Hero pattern: dark ink headline with one key phrase in orange — e.g. "…Marketing Agency System **100% FREE**".

---

## 4. Shape, spacing & depth

| Token | Value |
|---|---|
| `--radius` | `16px` (cards, video frame) |
| `--radius-sm` | `10px` (inner panels, inputs) |
| Pill radius | `999px` (buttons, benefit pills, top badge) |
| `--shadow` | `0 10px 40px -12px rgba(26, 20, 16, 0.16)` |
| `--shadow-lg` | `0 24px 70px -22px rgba(26, 20, 16, 0.16)` |
| Max content width | `1120px` |
| Section spacing | 80–120px vertical |

Shadows are soft and brown-tinted, never grey or black-heavy.

---

## 5. Components

**Primary button** — pill shape, `#EE6A1A` background, white text, 600 weight, padding 14px 32px, soft orange shadow `0 10px 30px -10px rgba(238,106,26,.55)`. Hover: `#C2510F`.

**Secondary link/button** — no fill, `#5B4CE0` text, optional arrow "→".

**Top badge** — white pill with `#EFE2D7` border, small uppercase text in `--body`, centered above hero headline.

**Benefit pills** — `#E3F8EF` background, `#0E6B44` text, "✓" prefix, 12px, pill radius. Shown in a row under hero copy.

**Section eyebrow** — Geist Mono, uppercase, violet, numbered: "01 — WHAT WE DO".

**Service cards** — white, 1px `#EFE2D7` border, 16px radius, 20–24px padding. Title in ink, body in `--body`, checklist with green ✓.
**Featured card** — same, but 1.5px `#5B4CE0` border and a violet-tint badge ("CORE SERVICE").

**Social proof** — row of small round avatars + "★★★★★" in gold + "1,100+ 5-star reviews" in muted text, centered under the CTA.

**Video / image frame** — 16px radius, `--shadow-lg`.

---

## 6. CSS variables (copy-paste)

```css
:root {
  --bg: #FBF8F6;
  --grid-line: rgba(26, 20, 16, 0.055);
  --card: #FFFFFF;
  --border: #EFE2D7;

  --ink: #1A1410;
  --body: #4A443F;
  --muted: #8A7D74;

  --primary: #EE6A1A;
  --primary-dark: #C2510F;
  --primary-bright: #FF7D2E;
  --primary-tint: #FDEEE4;
  --gold: #E0A13A;

  --violet: #5B4CE0;
  --violet-strong: #3F32B8;
  --violet-tint: #EFEDFE;
  --success: #14965F;
  --success-ink: #0E6B44;
  --success-tint: #E3F8EF;

  --font-head: "Sora", "Inter", system-ui, sans-serif;
  --font-body: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, Menlo, Consolas, monospace;
  --font-serif: "Instrument Serif", Georgia, serif;

  --radius: 16px;
  --radius-sm: 10px;
  --shadow: 0 10px 40px -12px rgba(26, 20, 16, 0.16);
  --shadow-lg: 0 24px 70px -22px rgba(26, 20, 16, 0.16);
}
```

---

## 7. Do / Don't

**Do**
- Keep the page light and warm; let the grid show between sections.
- Use one orange CTA per viewport, repeated down the page.
- Center the hero; keep copy short and benefit-led.
- Use violet eyebrows to number and label sections.

**Don't**
- Don't use pure grey (`#888`, `#ccc`) — every neutral leans warm/brown.
- Don't put orange and violet side by side on equal-weight buttons.
- Don't use heavy black shadows or dark section backgrounds.
- Don't use pure black text — use `#1A1410`.
