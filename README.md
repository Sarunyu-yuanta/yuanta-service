# YSinvest · YUANTA Services — clickable prototype

Pixel-perfect, clickable prototype of the Figma flow **Streaming to YSinvest › 23 Nov 2028**
(YSinvest – UX/UI Improvement), built with **Next.js (App Router)**. Internal design — not for public release.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 for the prototype shell (screen list + phone frame), or go straight to a screen,
e.g. http://localhost:3000/screens/00-streaming.

## Screens

| Route | Screen | Figma |
|---|---|---|
| `/screens/00-streaming` | Streaming (entry; tap **YUANTA Services**) | 6103:93974 |
| `/screens/01-home` | Home · Quick Brief While Away | 6103:93687 |
| `/screens/02-ai-assistant` | YSinvest AI Assistant (live "AI is typing" chat) | 6103:93981 |
| `/screens/03-account` | Account | 6103:94108 |
| `/screens/04…06-explore-*` | Explore Services sheet (Transactions / Document / Other) | 6196:97295 · 97995 · 98355 |
| `/screens/07-research` | Research | 6238:4630 |
| `/screens/08-block-trade` | Block Trade (tabs + margin simulator) | 6243:7791 |
| `/screens/09-yt-products` | YT Products | 6296:7127 |
| `/screens/10-wealth` | Wealth | 6299:9496 |

## Structure

- `app/screens/*/page.tsx` — one route per Figma frame (markup converted 1:1 from the original HTML prototype)
- `components/` — `SubHeader`, `BottomBar` (ask bar), `TabBar`, client wrappers (`ChatClient`, `BlockTradeClient`, `ProtoClient`)
- `lib/` — interaction logic: `chat.ts` (streamed replies), `blockTrade.ts` (simulator), `proto.ts` (tabs, carousels, no-op links)
- `styles/` — design tokens (Figma variables) and component / screen CSS
- `public/assets/` — icons and images exported from Figma

Pages navigate with plain links (full page loads) so the cross-document View Transitions in
`styles/components.css` run between screens.

## Design QA (development only)

- `/compare?s=01-home&h=2420` — built screen next to the Figma render; add `&mode=diff` for a difference blend.
- Shell overlay: tick **Overlay Figma reference** on `/`.

Figma renders live in `design-ref/` and are served only by `next dev`.

## Deploy

Hosted on Vercel; every push to `main` redeploys.
