# garfieldlol

Personal bio-link page in the style of guns.lol: click-to-open intro, fullscreen looping video with sound, and a glass profile card. No backend, database, login, or environment variables.

Built with Vite, React, TypeScript, Tailwind CSS, and shadcn/ui.

## Change the content

Everything you need to edit lives in [`src/config.ts`](./src/config.ts):

| Field | What it does |
| --- | --- |
| `username` | Name shown on the card, in the browser tab, and in the footer |
| `bio` | Short text under your name |
| `avatar` | Path to your avatar image (default `/avatar.png`, file lives in `public/`) |
| `video` | Background video URL (mp4/webm) |
| `accentColor` | Accent hex color for glows, slider, caret, and hover effects |
| `typewriter` | `true` types the bio out after opening, `false` shows it at once |
| `socials` | List of `{ name, url, icon }` — `name` is the tooltip, `icon` is one of `discord`, `github`, `instagram`, `kick`, `mail`, `pinterest`, `reddit`, `roblox`, `snapchat`, `spotify`, `steam`, `telegram`, `tiktok`, `twitch`, `website`, `x`, `youtube` |

### Avatar and favicons

1. Replace `public/avatar.png` with your own image (square works best).
2. Run `npm run favicons` to regenerate `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, and `icon-512.png` from the center of the new avatar. Adjust `CROP_RATIO` / `CENTER_Y` at the top of `scripts/generate-favicons.mjs` if the face is off-center.

### Link previews and tab title

`index.html` holds the static `<title>`, description, and Open Graph/Twitter tags. The tab title is also kept in sync with `config.username` at runtime. Update the static tags in `index.html` if you change your username or bio.

`og:image` points to `https://garfieldlol.vercel.app/avatar.png`. If your deployment uses a different domain, change the two `og:image` / `twitter:image` URLs in `index.html`.

## Local development

```bash
npm install
npm run dev
```

```bash
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build locally
npm run lint      # oxlint
```

## Deploy (Vercel)

- The repo is connected to Vercel; **every push to `main` triggers a production deploy**.
- Vercel's Vite preset detects the project automatically: build command `npm run build`, output directory `dist`. No `vercel.json`, server code, or environment variables are needed.
- Open the page and click once to allow audio; the browser blocks autoplay with sound until that click.
