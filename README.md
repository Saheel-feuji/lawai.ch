# la wai | Pilates – website

Redesign of [lawai.ch](https://lawai.ch) with the **exact content of the current site** (all three pages, same texts, same order).

**Stack:** Next.js 16 (React 19, App Router, static export) · Tailwind CSS 4 · Motion · Lenis smooth scrolling.
Fonts (Archivo, Instrument Serif) are bundled at build time – no requests to Google.

## Run it

```bash
npm install
npm run dev        # site: http://localhost:3000 · admin: http://localhost:3000/admin/index.html
```

Locally the admin runs in **local mode**: no login, and saving writes straight into `content/data/*.json`.

## Build & deploy

```bash
npm run build      # → admin + static site in out/
```

Deploy on Vercel or Netlify (see *Admin* below). `out/` is plain HTML, so it also runs on any web host,
but then the admin's "save → site updates" needs a host that rebuilds from GitHub.

## Where things live

| What | File |
| --- | --- |
| Home (all texts, photos, team logos, features, principles) | `content/data/home.json` |
| Kurse (title, photo, every course) | `content/data/courses.json` |
| Kontakt (title, photo, form labels & messages) | `content/data/contact.json` |
| Allgemein (logo, menu, phone, e-mail, Instagram, footer, Google titles, maintenance page) | `content/data/site.json` |
| Admin fields, labels and help texts | `tina/config.ts` |
| Colours, type sizes, animations | `app/globals.css` |

All of these are edited in the admin; there is no content hard-coded in the components.
Photos live in `public/images/` (new uploads land there too). On every `dev` / `build`,
`npm run images` (scripts/optimize-images.mjs) turns them into WebP files in 9 widths in `public/_img/`,
and the pages load the size that fits each screen. Nothing to do by hand: just upload the original photo.

## Speed

- Photos: responsive WebP, cached for a year (file names change when a photo changes) – see `vercel.json`.
- Tina's editing code only loads inside the admin preview, never for visitors (`lib/live.tsx`).
- Fonts: only the Latin subset is bundled; animations use Motion's lightweight `LazyMotion` mode.

## Admin for the client (TinaCMS)

The client edits everything at **`https://lawai.ch/admin/`**:

- Pick a page (Home, Kurse, Kontakt, Allgemein): the form opens **next to the live website**.
  Every change shows up in the preview while typing, and clicking a text or photo in the preview opens its field.
- Courses, paragraphs, features, principles and team logos can be added, deleted and reordered by dragging;
  the layout adapts on desktop and mobile.
- Photos: upload or pick from the media library, choose which part stays visible when cropped, add a description.
- **Save** commits to this GitHub repo; Vercel / Netlify rebuilds the site (about 1–2 minutes until it is live).
- «Allgemein → Wartungsseite anzeigen» switches the whole site to the maintenance page.

### One-time setup

1. **Tina Cloud:** sign up at [app.tina.io](https://app.tina.io), create a project and connect it to this GitHub repo (branch `main`).
   Under *Configuration → Site URLs* add `https://lawai.ch` (and `http://localhost:3000`).
2. **Tokens:** copy the *Client ID* and create a *read-only token* in the project.
3. **Hosting env vars** (Vercel: Project → Settings → Environment Variables · Netlify: Site configuration → Environment variables):
   - `NEXT_PUBLIC_TINA_CLIENT_ID` = Client ID
   - `TINA_TOKEN` = read-only token
4. **Build settings:** build command `npm run build`, output directory `out`.
5. **Client login:** in Tina Cloud → *Collaborators*, invite the client's e-mail address (free plan: 2 users).
   The client then logs in at `lawai.ch/admin` with that e-mail.

### Redirects
`out/.htaccess` only works on Apache. On Vercel / Netlify, recreate `/uebersicht/` → `/kurse/` and `/contact/` → `/kontakt/`
in `vercel.json` or `netlify.toml` if the old WordPress URLs should keep working.
