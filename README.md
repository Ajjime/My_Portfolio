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
- 🗂️ **Filterable projects** (All / Web / App / API)
- 📅 **Experience timeline** + 🏅 **Certifications** section
- 📨 **Contact form** with inline validation (demo)
- ♿ **Accessible** — skip link, focus rings, ARIA labels, 4.5:1 contrast

## Add your photos (3-photo rotation)

The hero card cycles through **3 photos in one slot** with a smooth crossfade
(auto-advances every 3.5s, pauses on hover, clickable dots, respects reduced-motion).

1. Drop three photos into `assets/` named **`profile-1.jpg`**, **`profile-2.jpg`**, **`profile-3.jpg`** (`.png` works too).
2. They appear instantly. Until then, numbered placeholders (1 / 2 / 3) show so you can see the rotation.
3. Tip: use photos shot at the **same crop/zoom** so the crossfade lines up cleanly.
4. **Background removal** isn't automatic in this environment — see options below.

> Want fewer/more photos? Add or remove `<img class="photo-img">` tags inside
> `#photoStack` in `index.html` — the dots and rotation adapt automatically.

### Removing the photo background

Pick whichever is easiest:

- **Online (fastest):** upload to [remove.bg](https://www.remove.bg) or [photoroom.com](https://www.photoroom.com), download the transparent PNG, save it as `assets/profile.png`, and change the hero `src` to `assets/profile.png`.
- **Local (Python):**
  ```bash
  pip install rembg pillow
  rembg i assets/profile.jpg assets/profile.png
  ```
- Or just ask me — drop `profile.jpg` in `assets/` and I'll run the removal for you.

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
| Contact backend | `initForm()` in `script.js` — swap demo `setTimeout` for Formspree / your API |

## Files

```
index.html                      markup & content
styles.css                      design tokens, layout, animations
script.js                       data + theme, scroll-spy, interactions
assets/profile-placeholder.svg  shown until you add profile.jpg
```

Icons: [Lucide](https://lucide.dev). Fonts: Geist + Inter (Google Fonts).
