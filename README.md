# Portfolio — Carlos Bermúdez Mancebo

Personal portfolio site. Backend developer, Java.

Bilingual (EN/ES), light/dark theme, cyberpunk-leaning minimal aesthetic.

---

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- lucide-react (icons)
- No UI framework, no i18n library — both are hand-rolled

---

## Run locally

```bash
pnpm install
pnpm dev
```

Opens at [http://localhost:5174](http://localhost:5174).

## Build

```bash
pnpm build     # output → dist/
pnpm preview   # serve the production build locally
```

---

## Project structure

```
src/
├── components/       UI sections
│   ├── Navbar.tsx    fixed header, scroll-spy, theme + language toggles
│   ├── Hero.tsx      name, role, photo, CTAs
│   ├── About.tsx     bio + education
│   ├── Stack.tsx     skill groups
│   ├── Experience.tsx timeline
│   ├── Projects.tsx  project cards
│   ├── Contact.tsx   email + socials
│   ├── Footer.tsx
│   ├── Section.tsx   shared section wrapper
│   └── BrandIcons.tsx GitHub / LinkedIn SVGs
├── data/
│   └── profile.ts    ← edit personal info, skills and projects here
├── i18n/
│   ├── translations.ts  ← edit EN/ES copy here
│   └── I18nContext.tsx
├── hooks/
│   ├── useTheme.ts   light/dark, persisted
│   └── useReveal.ts  scroll-reveal via IntersectionObserver
└── index.css         design tokens + effects
```

---

## Editing content

**Personal info, skills, projects** → `src/data/profile.ts`

**All text (EN + ES)** → `src/i18n/translations.ts`

**Colours and effects** → CSS variables at the top of `src/index.css`
(`:root` for dark, `html.light` for light)

---

## Profile photo

The photo lives at `public/profile.jpg`. To change it, replace that file.

If it is missing, a placeholder (`public/profile.svg`) is shown automatically.
Square image recommended, at least 576×576.

---

## Deploy (Cloudflare Pages)

Deployed by direct upload from local — the project is **not** connected to Git,
so pushing to GitHub does not publish anything.

```bash
pnpm run deploy:cf
```

That builds and uploads `dist/` to the `portfolio` Pages project.

First time on a new machine:

```bash
npx wrangler login
```

No environment variables required — the site is fully static.

Live: [danthalion.com](https://danthalion.com)
