# Tellen Automation — Design system

Written down from the approved v4 site (tokens live in `public/css/styles.css` `:root`).
Keep new work inside these choices.

## Direction
Dark, technical, trustworthy. Navy/black base, electric-blue light, metallic silver T mark,
3D glowing faceted orb in the hero (keep it; no pulsing "heartbeat" effects — rejected).
Dark-only site (`color-scheme: dark`), pure black background on every section; cards keep the navy fill so they stand off the black. The 3D scene uses a dark studio environment (dark walls, a few bright strips) so the ring reads as polished steel and the blue core leads.

## Color
| Token | Value | Use |
|---|---|---|
| `--bg` | `#000000` | Page background — pure black everywhere, hero included |
| `--navy` | `#07182a` | Section backgrounds |
| `--card` | `#081b30` | Cards, panels |
| `--line` | `#204b71` | Borders, dividers |
| `--blue` | `#087ff2` | Accents, borders, icons (not behind white text) |
| `--action` | `#1668e3` | The one fill for anything with white text: buttons, chat bubbles, tags (5.1:1) |
| `--cyan` | `#43b9ff` | Links, icons, highlights |
| `--white` | `#f4f8ff` | Headings, body on dark |
| `--muted` | `#b5c5d7` | Secondary text |
| Focus ring | `#7dd3ff`, 3px, 3px offset | Every focusable element |
| Placeholder flag | `#ffb020` dashed on `#2a1d05` | Unfinished content only — never ship |

## Type
- Display: Space Grotesk 700 (never 800 — no real face). Section h2 `clamp(28px, 3vw, 42px)`, tight tracking `-.035em`.
- Body: Inter 400–600, 1.55 line height, 14–16px.
- Labels/eyebrows: JetBrains Mono, 11px, `.18em` tracking, uppercase, cyan.

## Layout
- Container `.wrap`: `min(1200px, 100% - 44px)`; 36px gutters under 680px.
- Section padding 86px vertical.
- Breakpoints: 900px (grids collapse to 1–2 columns), 760px (two-column splits stack), 680px (phone).
- Cards: 14–18px radius, 1px `--line` border, dark gradient fill, soft drop shadow.

## Components
Primary button `.btn` (blue fill), secondary `.btn.secondary` (outline), eyebrow + h2 + lead `section-head`,
price cards, step grid, industry cards, FAQ `<details>`, chat transcript bubbles, floating chat launcher.

## Content rules
- No invented testimonials, logos, stats or results. Use a marked placeholder until real ones exist.
- Prices shown are proposed launch rates with the fine print kept next to them.
- AI disclosure stays visible on the page and in the chat.

## Voice and copy
- Sentence case for headings and buttons. Uppercase only for small mono labels (eyebrows, plan labels).
- Buttons say what happens ("Request a demo", "Choose Growth"); no arrows or exclamation marks.
- No developer-facing text on the page (server, validation, IDs). Status messages are short and plain.
- Claims stay factual: "Recommended", not "Most popular", until there are customers to back it.
