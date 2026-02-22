# Portfolio

Personal portfolio built with **Next.js** (App Router), **TypeScript**, and **Tailwind CSS**.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
├─ app/                  # Routes (App Router)
│   ├─ about/
│   ├─ music/
│   ├─ projects/
│   │   └─ [slug]/
│   ├─ studies/
│   │   └─ [slug]/
│   ├─ layout.tsx        # Root layout (Header + Footer)
│   └─ page.tsx          # Home
├─ components/           # Reusable UI components
├─ data/                 # All site content (edit these!)
│   ├─ site.ts           # Name, tagline, bio, social links
│   ├─ projects.ts       # Project entries
│   ├─ modules.ts        # Study module entries
│   └─ music.ts          # Music categories & tracks
├─ types/                # TypeScript interfaces
public/
└─ images/               # Screenshots & visuals
```

## How to update content

All content lives in `src/data/`. You should never need to touch component or page files just to update text.

### Personal info (`src/data/site.ts`)

Edit `name`, `tagline`, `shortBio`, and `socialLinks` (GitHub, LinkedIn, email).

### Projects (`src/data/projects.ts`)

Each project is an object with:

- `slug` – URL-safe identifier (used in `/projects/[slug]`)
- `title`, `summary`, `description`
- `tags` – array of technology names
- `image` – optional path to a screenshot in `/public/images`
- `liveUrl` – optional external link
- `repoUrl` – optional GitHub/source link
- `highlights` – array of notable features

To add a project, add a new object to the `projects` array. To add a screenshot, drop the image in `public/images/` and reference it as `/images/filename.png`.

### Study modules (`src/data/modules.ts`)

Each module has:

- `slug` – URL-safe identifier (used in `/studies/[slug]`)
- `title`, `summary`
- `status` – `"completed"`, `"in-progress"`, or `"upcoming"`
- `keyTopics` – array of topic strings
- `tools` – array of tools/technologies used
- `notes` – free-text notes or reflections

### Music (`src/data/music.ts`)

Organised by categories (Focus, Deep Work, Chill). Each item has `title`, `artist`, and an external `url` (Spotify, YouTube, etc.).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |

## Deployment

Deploy to [Vercel](https://vercel.com), [Netlify](https://netlify.com), or any platform that supports Next.js. No backend or database required.
