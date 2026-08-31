<!-- Parent: ../AGENTS.md -->
<!-- Generated: 2026-08-26 | Updated: 2026-08-26 -->

# public — Static Assets & PWA

## Purpose
Static assets served directly by Vite. Contains favicon, PWA manifest, and any other public assets.

## Key Files

| File | Description |
|------|-------------|
| `favicon.svg` | App icon (SVG with teal/flame gradients) |
| `manifest.json` | PWA manifest for installability |

## PWA Manifest (`manifest.json`)

```json
{
  "name": "SmartDilute — Reagent Dilution Calculator",
  "short_name": "SmartDilute",
  "description": "Professional reagent dilution calculator for laboratory workflows",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0d0f14",
  "theme_color": "#00e5c3",
  "orientation": "portrait-primary",
  "scope": "/",
  "icons": [{ "src": "/favicon.svg", "sizes": "any", "type": "image/svg+xml" }],
  "categories": ["medical", "productivity", "utilities"],
  "shortcuts": [
    { "name": "Free Mode", "url": "/?mode=free" },
    { "name": "Scale Mode", "url": "/?mode=scale" },
    { "name": "Ratio Mode", "url": "/?mode=ratio" },
    { "name": "Concentration Mode", "url": "/?mode=concentration" }
  ]
}
```

## Favicon (`favicon.svg`)

- SVG format with gradient design (teal/flame)
- Scalable, no rasterization needed
- Referenced in `index.html` as `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`

## For AI Agents

### Working In This Directory
- Files served as-is by Vite (no processing)
- Reference via absolute paths: `/favicon.svg`, `/manifest.json`
- PWA manifest linked in `index.html` head

### Adding Assets
1. Place file in `public/`
2. Reference as `/filename.ext` in code
3. Update `manifest.json` if adding icons

### PWA Requirements
- `manifest.json` linked in `index.html`
- `theme-color` meta tag in `index.html`
- HTTPS required for install (works on localhost for dev)
- `display: "standalone"` for app-like experience

## Dependencies

### Internal
- Referenced from `index.html`

### External
- None

<!-- MANUAL: PWA installability requires HTTPS (except localhost). Service worker not yet implemented — planned for Phase 3. -->