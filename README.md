# Move One / Færðu einn

> Eyrnapinna-þrautir. Move one Q-tip to solve the puzzle.

A bilingual (Icelandic / English) puzzle game where you move exactly **one** Q-tip to solve each puzzle. Inspired by the classic matchstick puzzles. Built by Jens and son.

---

## 🎮 Tech Stack

- **Vite + React 18 + TypeScript**
- **Tailwind CSS** with Vesturgátt design tokens (navy `#1F3A73`, Jost + Fraunces)
- **Framer Motion** for Q-tip animations
- **Zustand** (with `persist` middleware) for client state
- **React Router** for navigation
- **Supabase** (optional) for auth, progress sync, leaderboards, and user-made puzzles
- **Deploy target:** Cloudflare Pages at `moveone.vesturgatt.com`

---

## 🚀 Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. (Optional) Set up Supabase

The app works fully offline using `localStorage` — Supabase is only needed if you want cross-device progress sync and leaderboards.

1. Create a new project at [supabase.com](https://supabase.com)
2. Copy `.env.example` to `.env.local` and fill in:
   ```
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
3. In the Supabase SQL Editor, run the contents of `supabase/schema.sql`

### 3. Run locally

```bash
npm run dev
```

Opens at [http://localhost:5173](http://localhost:5173).

### 4. Build for production

```bash
npm run build
```

Output goes to `dist/`.

---

## ☁️ Deploying to Cloudflare Pages

### First-time setup

1. Push this repo to GitHub
2. In the Cloudflare dashboard, go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. Select the repo, then configure the build:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variables:** add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (if using Supabase)
4. Deploy

### Custom domain (`moveone.vesturgatt.com`)

1. In Cloudflare Pages, open your project → **Custom domains** → **Set up a custom domain**
2. Enter `moveone.vesturgatt.com`
3. Since `vesturgatt.com` is already on Cloudflare, the CNAME is added automatically

---

## 📱 Next steps (roadmap)

- [ ] Fix the arrow-flip puzzle (level 6) so the end state looks cleaner
- [ ] Let Jens Jr. design levels in-app (custom level editor using `custom_levels` table)
- [ ] Add a weekly "puzzle of the week" featuring user-made levels
- [ ] Capacitor wrapper → App Store + Play Store
- [ ] More puzzle categories: word puzzles, counting, geometric transforms
- [ ] Global leaderboard for fewest moves per level

---

## 🗂 Project structure

```
src/
├── App.tsx                    # Router + auth sync
├── main.tsx                   # Entry point
├── index.css                  # Tailwind + globals
├── types.ts                   # Shared TS types
├── data/
│   └── levels.ts              # All 8 puzzle definitions
├── i18n/
│   └── strings.ts             # IS/EN translations
├── lib/
│   ├── supabase.ts            # Supabase client
│   └── puzzleLogic.ts         # Solution checking
├── store/
│   └── gameStore.ts           # Zustand + persist + Supabase sync
├── hooks/
│   └── useSound.ts            # Web Audio beeps
├── components/
│   ├── Qtip.tsx               # SVG Q-tip with spring animation
│   ├── DecorationSymbol.tsx   # +, = symbols for Roman levels
│   ├── DestinationGhost.tsx   # Dashed target outline
│   └── LanguageToggle.tsx     # IS/EN switcher
└── screens/
    ├── HomeScreen.tsx         # Landing
    ├── LevelsScreen.tsx       # Level grid
    └── PlayScreen.tsx         # Gameplay

supabase/
└── schema.sql                 # Tables + RLS policies

public/
├── _redirects                 # SPA fallback for Cloudflare Pages
└── manifest.webmanifest       # PWA manifest
```

---

## 🎨 Design

The visual language follows the **Vesturgátt** system:

- **Primary:** Navy `#1F3A73`
- **Background:** Cream `#FAF7F0` (warmer than pure white, kinder on the eye)
- **Accents:** Saffron `#F4A261` (selection), Sage `#7FB069` (solved), Terracotta `#E76F51` (hints)
- **Q-tip colors:** Stick `#E8D5B7`, cotton `#FFFDF7`
- **Type:** Jost for display/UI, Fraunces (italic variable) for numerals and accents
- **Style:** All-caps letter-spaced headings, rounded soft shapes, generous whitespace

---

## 📜 License

Private — © Vesturgátt ehf.
