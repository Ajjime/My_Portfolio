# Cyrel Jave Morales — Developer Portfolio

A clean, premium, responsive personal portfolio inspired by **shadcn/ui**, **Vercel**, and **Linear**.
Minimal black / white / gray palette, Geist + Inter typography, zero build step — just open `index.html`.

## Features

- 🎨 **Premium minimal design** — monochrome, subtle borders, rounded cards, soft shadows
- 🖼️ **Hero photo card** — floating, animated, with status chips
- 🌗 **Dark & light mode** with persisted preference
- 🧭 **Sticky navbar** with smooth scrolling + **scroll-spy** active states
- 📱 **Fully responsive** — desktop / tablet / mobile (375 → 1440px)
- ✨ **Smooth animations** — fade-up on load, scroll reveal, hover lift (respects `prefers-reduced-motion`)
- 🗂️ **Filterable projects** (All / Web / App)
- 📅 **Experience timeline** + 🏅 **Certifications** section
- 📨 **Contact form** with inline validation (demo)
- ♿ **Accessible** — skip link, focus rings, ARIA labels, 4.5:1 contrast

## Hero photo

The hero card shows your portrait from **`assets/profile-1.webp`** (optimized WebP).
To swap it, replace that file (keep the name) or change the `src` on the
`.photo-img` in `index.html`.

> Want a rotating gallery? Add more `<img class="photo-img">` tags inside
> `#photoStack` in `index.html` — clickable dots + auto-crossfade adapt automatically.
> Tip: keep the **same crop/zoom** across photos so the crossfade lines up.

Project screenshots live in `assets/projects/*.webp`, served as optimized WebP
for fast loads on GitHub Pages.

## Run it

Double-click `index.html`, or serve locally:

```bash
python -m http.server 5173   # then open http://localhost:5173
```

## Make it yours

| What | Where |
|------|-------|
| Name, tagline, bio | `index.html` (hero + about) |
| Skills | `SKILL_GROUPS` in `script.js` |
| Projects | `PROJECTS` in `script.js` |
| Experience / education | `TIMELINE` in `script.js` |
| Certifications | `CERTS` in `script.js` |
| Social links | search `github.com` / `linkedin.com` in `index.html` |
| Colors / fonts | CSS tokens at top of `styles.css` (`:root` + `html.dark`) |
| Contact backend | set `FORMSPREE_ENDPOINT` at the top of `initForm()` in `script.js` |

## Files

```
index.html              markup & content + SEO / social meta
styles.css              design tokens, layout, animations
script.js               data + theme, scroll-spy, interactions
assets/profile-1.webp   hero portrait
assets/projects/        project screenshots (WebP)
assets/favicon.svg      site icon  ·  assets/og-image.png  social share card
libs/                   bundled lucide / lenis / three (no runtime CDN)
```

Icons: [Lucide](https://lucide.dev). Fonts: Geist + Inter (Google Fonts).
