# Liveinn

Premium corporate PG website for [Liveinn Apartments](https://liveinn.co.in) — Powai & Andheri East.

## Stack

- Next.js 15 (App Router)
- Tailwind CSS 4
- Framer Motion
- Marzipano (360° virtual tour)
- Chatbase AI chat widget

## Local development

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3070](http://127.0.0.1:3070)

```bash
npm run build
npm run start
```

## Deploy on Vercel

1. Import [ankitbansal2101/liveinn](https://github.com/ankitbansal2101/liveinn) in the [Vercel dashboard](https://vercel.com/new)
2. Framework preset: **Next.js** (auto-detected)
3. Build command: `npm run build`
4. Output: default Next.js (no static export needed)
5. Deploy

Or with the CLI:

```bash
npx vercel
```

## Virtual tour

Sample panoramas live in `public/tour/`. Replace these equirectangular JPGs for real property photography:

- `room.jpg`
- `bathroom.jpg`
- `common-area.jpg`
- `kitchen.jpg`
- `lobby.jpg`
- `terrace.jpg`

Scene graph and hotspots: `src/data/tour.ts`
