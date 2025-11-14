# svelte-ai-starter

Minimal SvelteKit + Tailwind starter for AI text generation & chat.

## Features
- SvelteKit project skeleton (TypeScript optional strict)
- TailwindCSS (forms plugin) configured
- API endpoint: `POST /api/generate` for prompt or chat messages
- Server action: form based generation using progressive enhancement
- Components: `TextGenerate` and `Chat` with minimal UI
- Central AI call wrapper (`src/lib/server/ai.ts`) using OpenAI-style API

## Getting Started
```bash
npm install
npm run dev
```
Visit `http://localhost:5173` (or the port shown) for the UI.

## Environment
Create `.env` with:
```
OPENAI_API_KEY=sk-...
```
SvelteKit automatically loads ENV vars prefixed without needing import (access via `process.env` in server code).

## API Usage
### POST /api/generate
Body (prompt):
```json
{ "prompt": "Write a haiku about Svelte" }
```
Body (chat messages):
```json
{ "messages": [
  { "role": "system", "content": "You are a helpful assistant." },
  { "role": "user", "content": "Hello!" }
]}
```
Response:
```json
{ "text": "...model output..." }
```

## Server Action
The root page includes a form enhanced by SvelteKit. Submitting calls the `generate` action in `+page.server.ts` which uses the shared `callAI` helper.

## Styling
Tailwind classes in components. Customize via `tailwind.config.cjs`.

## Extending
- Swap OpenAI for any provider by editing `src/lib/server/ai.ts`.
- Add streaming by converting endpoint to use `ReadableStream` and returning `new Response(stream)`.
- Persist chat messages using a database or KV store.

## Scripts
- `npm run dev` - start dev server
- `npm run build` - production build
- `npm run preview` - preview build
- `npm run check` - type & Svelte check

## License
MIT
