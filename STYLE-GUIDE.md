# Style Guide

Design system and component reference for AiFee. Built on the "Grounded Generosity" design philosophy.

## Design Philosophy

AiFee favors quiet confidence and organic trust over aggressive calls-to-action and digital noise. Every feature is considered, not fussy. The experience must feel solid, reliable, and trustworthy — especially in payment flows.

**Core Tenets:**
- **Intentional Simplicity** — Clean UI with generous whitespace
- **Grounded Trust** — Tactile textures and unhurried interactions
- **Editorial Style** — Each creator's page feels like a beautifully designed independent magazine

## Typography

| Element | Font | Tailwind Class | Usage |
|---------|------|---------------|-------|
| Display XL | Cormorant Garamond | `font-display text-display-xl` | Hero headings |
| Display LG | Cormorant Garamond | `font-display text-display-lg` | Section headings |
| Display MD | Cormorant Garamond | `font-display text-display-md` | Sub-section headings |
| Display SM | Cormorant Garamond | `font-display text-display-sm` | Card headings |
| Body | Karla | `font-body text-base` | All body copy |
| Small | Karla | `font-body text-sm` | Descriptions, metadata |
| Label | Karla (uppercase) | `label` | Section overlines, form labels |
| Field Label | Karla | `field-label` | Form field labels |

## Colors

### Paper (Backgrounds)

| Name | Tailwind | Hex | Usage |
|------|----------|-----|-------|
| Paper 50 | `paper-50` | #fdfcfb | Card backgrounds |
| Paper 100 | `paper-100` | #faf8f5 | Page background |
| Paper 200 | `paper-200` | #f5f0eb | Section backgrounds |
| Paper 300 | `paper-300` | #ede5db | Decorative elements |
| Paper 400 | `paper-400` | #e8dfd5 | Borders, dividers |
| Paper 500 | `paper-500` | #d5cabb | Input borders |

### Terracotta (Primary Accent)

| Name | Tailwind | Hex | Usage |
|------|----------|-----|-------|
| Terracotta 50 | `terracotta-50` | #fdf3ee | Light backgrounds |
| Terracotta 100 | `terracotta-100` | #fae4d9 | Hover backgrounds |
| Terracotta 500 | `terracotta-500` | #c4704b | Primary buttons, brand |
| Terracotta 600 | `terracotta-600` | #a85a3a | Hover states |
| Terracotta 700 | `terracotta-700` | #8c4930 | Active states |

### Sage (Success / Support)

| Name | Tailwind | Hex | Usage |
|------|----------|-----|-------|
| Sage 50 | `sage-50` | #f1f5f1 | Success backgrounds |
| Sage 500 | `sage-500` | #5b7a5e | Donate buttons, progress bars |
| Sage 600 | `sage-600` | #4a6b4d | Hover states |

### Ink (Text)

| Name | Tailwind | Hex | Usage |
|------|----------|-----|-------|
| Ink 300 | `ink-300` | #aaa7a1 | Placeholder text |
| Ink 400 | `ink-400` | #8a867f | Secondary text |
| Ink 500 | `ink-500` | #6f6b65 | Muted text |
| Ink 700 | `ink-700` | #494641 | Body text |
| Ink 900 | `ink-900` | #2e2c29 | Headings |

## Component Classes

### Buttons
- `.btn-primary` — Terracotta background, white text (main CTAs)
- `.btn-secondary` — Transparent with border, fills to dark on hover
- `.btn-outline` — Light border, terracotta on hover
- `.btn-sage` — Sage green background (donation/support actions)
- `.btn-ghost` — Text only, subtle hover
- `.btn-sm` / `.btn-lg` — Size variants

### Cards
- `.card` — Paper background with border
- `.card-hover` — Card with hover border and shadow

### Forms
- `.input` — Text inputs with paper background
- `.textarea` — Multi-line text input
- `.label` — Uppercase tracking label
- `.field-label` — Form field label

### Navigation
- `.nav-link` — Lowercase link with underline on hover
- `.nav-link-active` — Active nav link state
- `.tab` / `.tab-active` — Tab navigation

### Badges
- `.badge-terracotta` — Terracotta accent badge
- `.badge-sage` — Sage green badge
- `.badge-ink` — Neutral badge

### Avatar
- `.avatar` — Circle with initials
- `.avatar-sm` / `.avatar-md` / `.avatar-lg` / `.avatar-xl` — Size variants

## Animations

| Name | Class | Description |
|------|-------|-------------|
| Fade Rise | `animate-fade-rise` | Fade in while sliding up 24px |
| Fade In | `animate-fade-in` | Simple fade in |
| Breathe | `animate-breathe` | Gentle pulsing scale (backgrounds) |
| Scroll Reveal | `.reveal` + `.visible` | Intersection Observer triggered |

**Stagger classes:** `.stagger-1` through `.stagger-5` add transition delays.

## Texture

A subtle grain overlay (`grain::before`) creates a printed-on-paper feel at 2.5% opacity. Applied to `<body>` via the `grain` class.

## Spacing

Use Tailwind's spacing scale:
- `p-6` / `m-6` — Card padding (24px)
- `p-8` / `m-8` — Large card/section padding (32px)
- `.section` — 80px vertical padding
- `.section-tight` — 48px vertical padding
- `gap-4` — Standard gaps (16px)

## Icons

Using Lucide React. Import individually:

```tsx
import { Heart, Coffee, Package } from 'lucide-react'
```

Standard sizes:
- `h-3 w-3` — Inline decorative
- `h-4 w-4` — Buttons, inline with text
- `h-5 w-5` — Navigation, form icons
- `h-6 w-6` — Feature icons
- `h-10 w-10` — Empty state icons

## Responsive Breakpoints

| Breakpoint | Min Width | Usage |
|------------|-----------|-------|
| `sm:` | 640px | Mobile landscape |
| `md:` | 768px | Tablets |
| `lg:` | 1024px | Desktop |

Max content width: `max-w-6xl` (72rem / 1152px)
