# Tools & Services

## Development Tools
- **Node.js 22.5+** — JavaScript runtime
- **npm** — Package manager (workspaces supported)
- **Vite** — Frontend build tool
- **TypeScript** — Type safety
- **ESLint + Prettier** — Code quality
- **Vitest** — Unit tests
- **Testing Library** — UI component tests

## External Services
- **Neon** (DiagNotes) — Serverless Postgres
- **Neon Auth** (DiagNotes) — Authentication via Better Auth
- **Vercel** — Frontend hosting (auto-deploy from main)
- **Tauri** (DiagNotes, PT-INR) — Desktop app bundler

## Required Secrets (GitHub Actions)
```
VERCEL_TOKEN        — Vercel API token
VERCEL_ORG_ID       — Vercel organization ID
VERCEL_PROJECT_ID   — Vercel project ID (per repo)
NEON_API_KEY        — (DiagNotes) Neon API access
```

## CLI Commands for Agents

### Setup
```bash
npm install                    # Install all dependencies
npm run dev                    # Start dev server
npm --workspace server test    # Test specific workspace (DiagNotes)
```

### Quality Assurance
```bash
npm run lint                   # Check code style
npm run lint:fix              # Auto-fix style
npm run typecheck             # Type checking
npm test                      # Run all tests
npm run build                 # Production build
```

### Git Workflow
```bash
git status                     # See changes
git checkout -b feature/name   # Create feature branch
git add .                      # Stage all
git commit -m "..."           # Commit
git push                       # Push to remote
```

## Environment Setup

### DiagNotes
```bash
cp .env.example .env.local
# Set: DATABASE_URL, NEON_AUTH_BASE_URL, NEON_AUTH_JWKS_URL, DIAGNOTES_SECRET
```

### PT-INR / SmartDilute
No `.env` needed for local dev.
