# YSinvest · YUANTA Services — clickable prototype

Pixel-perfect, clickable prototype of the Figma flow **Streaming to YSinvest › 23 Nov 2028**
(YSinvest – UX/UI Improvement), built with **Next.js (App Router)**. Internal design — not for public release.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 — the Streaming app. Tap **YUANTA Services** to enter the app at
http://localhost:3000/yuanta-service.

## Routes

| Route | What |
|---|---|
| `/` | Streaming (entry; tap **YUANTA Services**) · Figma 6103:93974 |
| `/yuanta-service` | The whole YUANTA Services app on one page |

Inside `/yuanta-service`, the chips, the ask bar and the profile button switch the content panel in place,
like a native app: no page load and no URL change. Each panel is kept alive while hidden, so it keeps its
scroll position and state, and browser/Android Back returns to the previous panel.

| Panel (`?screen=`) | Screen | Figma |
|---|---|---|
| `01-home` | Home · Quick Brief While Away | 6103:93687 |
| `02-ai-assistant` | YSinvest AI Assistant (live "AI is typing" chat) | 6103:93981 |
| `03-account` | Account | 6103:94108 |
| `04…06-explore-*` | Explore Services sheet (Transactions / Document / Other) | 6196:97295 · 97995 · 98355 |
| `07-research` | Research | 6238:4630 |
| `08-block-trade` | Block Trade (tabs + margin simulator) | 6243:7791 |
| `09-yt-products` | YT Products | 6296:7127 |
| `10-wealth` | Wealth | 6299:9496 |

`/yuanta-service?screen=07-research` opens the app on that panel. In-app links are written this way and
are caught by the app, so a tap only switches panel.

## Structure

- `app/(app)/page.tsx` — Streaming (`/`); `app/(app)/yuanta-service/page.tsx` — the app
- `components/app/YuantaApp.tsx` — the one-page app: header + panels + ask bar, panel switching, Back
- `components/app/routes.ts` — screen ids → panels, `screenHref()`
- `components/panels/` — one component per Figma frame (markup converted 1:1 from the original HTML prototype)
- `components/` — `SubHeader`, `BottomBar` (ask bar), `TabBar`, `explore/`, client wrappers (`ChatClient`, `BlockTradeClient`, `ProtoClient`)
- `lib/` — interaction logic: `chat.ts` (streamed replies), `blockTrade.ts` (simulator), `proto.ts` (tabs, carousels, no-op links)
- `styles/` — design tokens (Figma variables) and component / screen CSS
- `public/assets/` — icons and images exported from Figma

## Design QA (development only, 404 in production)

- `/dev` — prototype shell: screen list + phone frame; tick **Overlay Figma reference** to check alignment.
- `/dev/compare?s=01-home&h=2420` — built screen next to the Figma render; add `&mode=diff` for a difference blend.

Figma renders live in `design-ref/` and are served (at `/dev/ref/<id>.png`) only by `next dev`.

## Deploy

Hosted on Vercel; every push to `main` redeploys.
