<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-08-26 | Updated: 2026-08-26 -->

# styles — Global CSS & Tailwind v4 Config

## Purpose
Global stylesheet with Tailwind v4 CSS-first configuration. Defines all design tokens, animations, and base styles.

## Key Files

| File | Description |
|------|-------------|
| `globals.css` | Tailwind v4 @theme config + base styles + animations |

## Design Tokens (CSS Custom Properties)

### Colors
| Property | Value | Usage |
|----------|-------|-------|
| `--color-bg` | `#0d0f14` | Page background |
| `--color-surface` | `#13161e` | Card backgrounds |
| `--color-surface2` | `#1a1e2a` | Elevated surfaces |
| `--color-border` | `#252a38` | Default borders |
| `--color-border-hi` | `#2e3548` | Focus/hover borders |
| `--color-accent` | `#00e5c3` | Primary teal accent |
| `--color-accent-dim` | `rgba(0,229,195,0.08)` | Accent backgrounds |
| `--color-accent-border` | `rgba(0,229,195,0.2)` | Accent borders |
| `--color-purple` | `#7c5cfc` | Secondary accent |
| `--color-red` | `#ff6b6b` | Error/danger |
| `--color-yellow` | `#f7c84b` | Warning |
| `--color-text` | `#e8eaf0` | Primary text |
| `--color-muted` | `#6b7280` | Secondary text |
| `--color-dim` | `#3d4455` | Disabled text |

### Typography
| Property | Value |
|----------|-------|
| `--font-mono` | `"Space Mono", monospace` |
| `--font-sans` | `"DM Sans", sans-serif` |

### Spacing & Radius
| Property | Value |
|----------|-------|
| `--radius` | `12px` |
| `--radius-sm` | `8px` |

## Animations

| Class | Keyframes | Duration |
|-------|-----------|----------|
| `.animate-fade-down` | `fadeDown` | 0.5s |
| `.animate-fade-up` | `fadeUp` | 0.45s |
| `.animate-pulse-subtle` | `pulse` | 2s infinite |

## Utility Classes

| Class | Purpose |
|-------|---------|
| `.scrollbar-thin` | Thin custom scrollbars |
| `.pill` | Rounded pill container (used in headers) |

## For AI Agents

### Working In This Directory
- Single source of truth for all design tokens
- All components use CSS custom properties — never hardcode colors
- Tailwind v4 uses `@theme` directive (not tailwind.config.js)
- Fonts loaded via Google Fonts in index.html (or locally)

### Adding New Tokens
1. Add to `@theme` block in `globals.css`
2. Use semantic naming: `--color-<purpose>`, `--font-<purpose>`, `--radius-<purpose>`
3. Update components to use new token

### Testing
- Visual regression via manual dev server review
- Lighthouse accessibility audit for contrast

## Dependencies

### Internal
- None (leaf module)

### External
- Tailwind CSS v4 (CSS-first)
- Google Fonts: Space Mono, DM Sans

<!-- MANUAL: Dark theme only (lab environments). Color contrast tested for WCAG AA. No light theme support. -->