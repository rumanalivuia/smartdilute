# Developer / AI Agent Guide

## Quick Start
1. `npm install`
2. `npm run dev` (or `npm run server` + `npm run web` for monorepo)
3. Run tests before committing: `npm test`

## Common Commands
- `npm run lint` — Check style
- `npm run lint:fix` — Auto-fix style
- `npm run typecheck` — Type check
- `npm test` — Run tests
- `npm run build` — Production build
- `npm run format` — Format code

## Agent Rules
- Always run `npm test` before pushing
- Do NOT modify package.json without asking
- Branch naming: `feature/`, `fix/`, `refactor/`
- Commit message format: `type(scope): description`

## Security Notes
- Never commit `.env.local` or secrets
- Database migrations must be tested
- Auth changes require review

## Tech Stack
- Node.js 22+, React 19, TypeScript, Vite, Tailwind CSS
- Deployment: Vercel (web), Tauri (desktop)
- Database: Neon Postgres or SQLite

## Working Style
This project uses vibe-coding — iterative, AI-assisted development.
1. Understand first — Ask clarifying questions before coding
2. Iterate in small steps — One feature at a time
3. Test as you go — Write tests with features
4. Commit frequently — Small, logical commits
5. Document as you code — Update README/ARCHITECTURE as you go

## DO ✅
- Always run tests before suggesting commits
- Suggest small, focused changes
- Ask before making breaking changes
- Include test cases with features
- Update documentation
- Use TypeScript strict mode
- Follow ESLint/Prettier rules

## DON'T ❌
- Suggest modifying package.json without asking
- Commit secrets or .env.local
- Remove existing features without discussion
- Skip tests
- Make multiple unrelated changes in one commit
- Use `any` type in TypeScript
- Deploy without running CI checks
