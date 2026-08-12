<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

`Someday` is a single client-side Next.js 16 (App Router, Turbopack) app. There is no backend, database, or auth — moodboard pins are persisted in browser `localStorage`, keyed per destination, so pins survive reloads and carry between sessions. Standard commands live in `package.json` and `README.md` (`npm run dev`, `npm run build`, `npm run lint`); there is no automated test suite.

- Open the dev server at `http://localhost:3000`, NOT `http://127.0.0.1:3000` (despite the README). On `127.0.0.1`, Next 16 blocks cross-origin dev resources, which 404s the `_next/static` assets so client JS never hydrates — pinning silently does nothing and the board page hangs on "Loading your board...". `localhost` works fine.
- `npm run lint` reports one pre-existing error in `hooks/useMoodboard.ts` (`react-hooks/set-state-in-effect`). It is unrelated to environment setup — do not treat it as a setup regression.
- Destination image cards load from `images.unsplash.com`; some may intermittently 404. This is an external dependency and does not affect app functionality (broken image icons only).
