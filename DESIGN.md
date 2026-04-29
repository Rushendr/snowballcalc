# SnowballCalc Design System

## Purpose & Context
Financial planning tool for debt payoff using the snowball method. Users input debts, simulate repayment, and visualize their freedom date. Emotional context: solving real financial stress → UI must feel authoritative, calm, results-focused.

## Aesthetic Direction
Professional clarity with approachable warmth. Clean, modern financial dashboard. No decoration, maximum information hierarchy and trust-building transparency.

## Color Palette

| Token | OKLCH | Usage |
|-------|------|-------|
| Primary | 0.54 0.18 255 | Blue-600, CTAs, accents, debt-free milestones |
| Accent | 0.18 0.08 255 | Blue-900, snowball input card background |
| Background | 0.982 0 0 | Slate-50, main page background |
| Card | 1.0 0 0 | Pure white, card surfaces |
| Border | 0.905 0.02 255 | Slate-200, card and input borders |
| Foreground | 0.22 0.01 255 | Slate-800, body text |
| Muted | 0.93 0.01 255 | Slate-100, secondary text and disabled states |
| Destructive | 0.55 0.22 25 | Red, for paid-off debt removal |
| Chart-1 | 0.65 0.22 40 | Debt burn-down line (warm) |
| Chart-2 | 0.52 0.18 260 | Secondary chart line (blue accent) |
| Chart-3 | 0.72 0.15 165 | Tertiary chart data (teal) |

## Typography

| Role | Font | Sizes | Weight |
|------|------|-------|--------|
| Display (headings) | DM Sans | 32px / 28px / 24px | 700 (bold) |
| Body | DM Sans | 16px / 14px | 400 / 600 |
| Mono (numbers) | Geist Mono | 16px / 14px / 12px | 400 |

Line height: 1.5 (body), 1.3 (headings). Letter-spacing: -0.01em (display).

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header | White bg, border-b, shadow-sm | Navigation, branding (TIGOY.com \| SnowballCalc) |
| Main grid | 3-column (1/3 input, 2/3 viz), slate-50 bg | Debt list (left), stats + charts (right) |
| Input cards | White, border-slate-200, rounded-3xl | Form fields, debt entry |
| Snowball input | Blue-900 bg, white text, rounded-2xl | Extra monthly payment emphasis |
| Debt list | White cards, stack vertical, rounded-3xl | Ordered debt display + metrics |
| Visualization | White containers, Recharts charts | Burn-down line, stacked debt bars |
| Ad banners | 960×200px, external image URLs | Above/below main form |
| Footer | White, border-t, sticky, ad space above | Links, copyright, menu |

## Spacing & Rhythm

- **Gutter:** 1.5rem (6 columns, 24px base)
- **Gap between cards:** 1rem
- **Gap between sections:** 2rem
- **Padding inside cards:** 1.5rem
- **Border radius:** 1.5rem (cards), 1rem (inputs), 0.75rem (secondary)

## Component Patterns

- **Button primary:** bg-primary, text-white, rounded-2xl, py-3 px-6, bold
- **Button secondary:** bg-secondary, text-foreground, rounded-1xl, py-2 px-4
- **Input field:** bg-input, border-border, rounded-2xl, focus:ring-primary/30
- **Card:** bg-card, border-border, rounded-3xl, shadow-card
- **Stat card:** Large text (24–32px), bold, primary color for "Freedom Date"

## Responsive Breakpoints

- **Mobile:** Stack 1-column, full-width cards
- **Tablet (md):** 2-column (inputs stacked left, viz compact right)
- **Desktop (lg):** Full 3-column grid

## Motion & Interaction

- **Transition:** All 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- **Hover:** Slight shadow lift on cards (+4px), opacity change on text
- **Focus:** Ring-2 ring-primary/30 on inputs
- **Animation entries:** slideUp 0.4s ease-out for card reveals

## Differentiation: The Signature Detail

"Freedom Date" callout in large primary-blue font, center-top position with yearly/monthly breakdown. Visual emphasis on the user's key metric — the one thing that matters most in debt payoff. This is where the tool's personality shines: results-first, not process-first.

## Constraints & Guardrails

- **No gradients:** Clean solids only
- **No decorative elements:** Every shadow, border, radius is functional
- **No rainbow charts:** Stick to 5-color palette; reuse chart colors across visualizations
- **Always visible text:** WCAG AA minimum contrast (L difference ≥ 0.7)
- **Icon usage:** Simple, consistent stroke weight (2px), 24px baseline
