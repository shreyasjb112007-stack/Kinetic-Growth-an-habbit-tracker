# Kinetic Growth — Frontend Design System (`design.md`)

Design source of truth: **Stitch Project**  
Implementation: Tailwind CSS v4 (`@tailwindcss/vite`) with `@theme` and `.dark` CSS custom properties in [`src/index.css`](./src/index.css).

---

## 1. Color Tokens (Light & Dark)

Theme switching is controlled by the `.dark` class on the root element (persisted via `useThemeStore` in `localStorage`) using `@variant dark (&:is(.dark *));`.

### Brand & Accent Tokens

| CSS Variable | Light (`@theme`) | Dark (`.dark`) | Usage |
|---|---|---|---|
| `--color-primary` | `#006c49` | `#4edea3` | Primary brand actions, active nav states, key headings |
| `--color-on-primary` | `#ffffff` | `#003824` | Text/icons on `bg-primary` |
| `--color-primary-container` | `#10b981` | `#10b981` | Emerald badges, progress rings, completed bars, CTAs |
| `--color-on-primary-container` | `#00422b` | `#00422b` | Text/icons on `bg-primary-container` |
| `--color-primary-fixed` | `#6ffbbe` | `#6ffbbe` | Fixed mint highlight |
| `--color-primary-fixed-dim` | `#4edea3` | `#4edea3` | Fixed dim mint accent |
| `--color-secondary` | `#0058be` | `#adc6ff` | Secondary links & accents |
| `--color-on-secondary` | `#ffffff` | `#002e6a` | Text/icons on `bg-secondary` |
| `--color-secondary-container` | `#2170e4` | `#0566d9` | Discover hero banner background |
| `--color-on-secondary-container` | `#fefcff` | `#e6ecff` | Text on `bg-secondary-container` |
| `--color-secondary-fixed` | `#d8e2ff` | `#d8e2ff` | Level/achievement chips |
| `--color-on-secondary-fixed` | `#001a42` | `#001a42` | High-contrast dark navy text on light/fixed surfaces |
| `--color-tertiary` | `#855300` | `#ffb3af` | Medium-tier status accents |
| `--color-tertiary-container` | `#e29100` | `#fc7c78` | Streak hero cards (`Current Streak`, `Hot Streak!`) |
| `--color-tertiary-fixed` | `#ffddb8` | `#ffddb8` | Streak chip background |
| `--color-on-tertiary-fixed` | `#2a1700` | `#410005` | Text on `bg-tertiary-fixed` |

### Surface & Neutral Tokens

| CSS Variable | Light (`@theme`) | Dark (`.dark`) | Usage |
|---|---|---|---|
| `--color-background` | `#f8f9ff` | `#131313` | Root page background |
| `--color-on-background` | `#0b1c30` | `#e2e2e2` | Primary page headings & text |
| `--color-surface` | `#f8f9ff` | `#131313` | AppShell & TopBar surface |
| `--color-on-surface` | `#0b1c30` | `#e2e2e2` | Primary card text |
| `--color-on-surface-variant` | `#3c4a42` | `#bbcabf` | Muted labels, subtitles, chart axis ticks |
| `--color-surface-container-lowest` | `#ffffff` | `#0e0e0e` | Base card surface (pair with `dark:bg-surface-container-high` for elevated cards) |
| `--color-surface-container-low` | `#eff4ff` | `#1b1b1b` | Form inputs, filter chips, hover backgrounds (pair with `dark:bg-surface-container`) |
| `--color-surface-container` | `#e5eeff` | `#1f1f1f` | Active sidebar item background, secondary containers |
| `--color-surface-container-high` | `#dce9ff` | `#2a2a2a` | Elevated dark cards, Recharts tooltip background, skeleton states |
| `--color-surface-container-highest` | `#d3e4fe` | `#353535` | Highest surface elevation |
| `--color-inverse-surface` | `#213145` | `#e2e2e2` | Tooltips / high-contrast inverse surfaces |
| `--color-inverse-on-surface` | `#eaf1ff` | `#303030` | Text on `bg-inverse-surface` |
| `--color-outline` | `#6c7a71` | `#86948a` | Strong outlines |
| `--color-outline-variant` | `#bbcabf` | `#3c4a42` | Subtle card borders (`border-outline-variant/30`) |
| `--color-error` | `#ba1a1a` | `#ffb4ab` | Validation & error states |
| `--color-error-container` | `#ffdad6` | `#93000a` | Error alert & destructive hover background |

---

## 2. Typography

- **Display & Headings:** `Lexend` (`--font-display`, `--font-headline-lg`, `--font-headline-md`)
- **Body & Labels:** `Plus Jakarta Sans` (`--font-body-lg`, `--font-body-md`, `--font-label-md`, `--font-label-sm`)
- **Icons:** `Material Symbols Outlined` (`.material-symbols-outlined` and `.material-symbols-outlined.filled`)

| Token | Size | Role |
|---|---|---|
| `--text-display` | `48px` | Hero streak numbers, ProgressRing percentage |
| `--text-headline-lg` | `32px` | Page titles |
| `--text-headline-md` | `24px` | Section & card headings |
| `--text-body-lg` | `18px` | Hero descriptions |
| `--text-body-md` | `16px` | Standard body copy & inputs |
| `--text-label-md` | `14px` | Buttons, nav items, chips, form labels |
| `--text-label-sm` | `12px` | Captions, metadata, chart axis ticks |

---

## 3. Spacing, Radius & Elevation

| Token | Value | Role |
|---|---|---|
| `--spacing-margin-mobile` | `16px` | Mobile horizontal padding |
| `--spacing-margin-desktop` | `40px` | Desktop horizontal padding |
| `--spacing-stack-sm` | `8px` | Tight vertical spacing |
| `--spacing-stack-md` | `16px` | Standard vertical spacing |
| `--spacing-stack-lg` | `32px` | Section vertical spacing |
| `--spacing-gutter` | `24px` | Grid/bento gap |
| `--spacing-container-max` | `1200px` | Max content width inside `AppShell` |
| `--radius-xl` | `0.75rem` | Inputs, buttons, nav items |
| `--radius-2xl` | `1rem` | Bento cards & modals |
| `--radius-3xl` | `1.5rem` | Hero banners & ShareModal |
| `--shadow-soft` | `0px 4px 20px rgba(0, 0, 0, 0.04)` | Cards & TopBar |
| `--shadow-card` | `0px 2px 8px rgba(0, 0, 0, 0.06)` | Compact cards |
| `--shadow-elevated` | `0px 8px 32px rgba(0, 0, 0, 0.10)` | Floating action button, dropdowns, Recharts tooltips |

---

## 4. Layout & Component Patterns

- **Shell (`AppShell`):**
  - Desktop (`md:` / `768px+`): Fixed left `Sidebar` (`w-64`), fixed `TopBar` (`h-16`), floating quick-add button at bottom-right.
  - Mobile (`< 768px`): Fixed `TopBar` and fixed `BottomNav` (`h-16`) with centered floating `+` action button.
- **Cards:** Use `bg-surface-container-lowest dark:bg-surface-container-high rounded-2xl shadow-soft border border-outline-variant/30` so cards stay crisp white in light mode and elevated `#2a2a2a` in dark mode.
- **Charts (Recharts):** Always reference CSS variables (`var(--color-on-surface-variant)`, `var(--color-surface-container-high)`, `var(--color-on-surface)`, `var(--color-primary-container)`) instead of hardcoded hex values so axes, bars, and tooltips adapt automatically on theme toggle.
- **Contrast Rules:** Never pair `text-white` with `bg-on-background` or `text-secondary` with `bg-white` (in `.dark`, `--color-on-background` is `#e2e2e2` and `--color-secondary` is `#adc6ff`). Use `bg-inverse-surface text-inverse-on-surface` or `text-on-secondary-fixed` instead.
