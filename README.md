# Cinexa

An ultra-minimalistic, cinematic video streaming interface. Dark by default,
content-first, built with React (Vite), Supabase auth, and the TMDB API.

## Stack

- **React 18 + Vite** — app shell and dev tooling
- **React Router 6** — client-side routing
- **Supabase** — authentication (email/password, password reset)
- **TMDB API** — movie/TV catalog data
- **react-icons** — iconography
- Plain CSS with a token system (`src/styles/tokens.css`) — no CSS framework

## Project structure

```
src/
  components/
    layout/     Navbar, Footer — app chrome
    movie/      HeroBanner, MovieRow, MovieCard — the streaming UI
    ui/         Skeleton, EmptyState, TrailerModal — shared primitives
  contexts/      Auth, Theme (dark/light), Toast, Watchlist
  hooks/         useLazyImage, useScrolled
  lib/           Supabase client
  pages/         One folder per route (auth/ groups the auth screens)
  routes/        ProtectedRoute
  services/      tmdb.js — every TMDB request lives here
  styles/        tokens.css (design system), base.css (resets)
```

## Getting started

```bash
npm install
cp .env.example .env   # fill in your Supabase project URL + anon key
npm run dev
```

### Environment variables

| Variable | Required | Notes |
|---|---|---|
| `VITE_SUPABASE_URL` | Yes | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Yes | Supabase anon/public key |
| `VITE_TMDB_API_KEY` | No | Falls back to a shared demo key if unset |

## Design system

Colors, spacing, typography and motion live as CSS custom properties in
`src/styles/tokens.css`, split into a dark theme (default) and a light theme,
toggled by `data-theme` on `<html>` via `ThemeContext`. Every color/background/
border transition uses the shared `--ease-premium` cubic-bezier curve.

## Watchlist storage

The watchlist is stored per-account in `localStorage` (keyed by user id) via
`WatchlistContext`. To persist it server-side instead, swap the `persist()`
function in `src/contexts/WatchlistContext.jsx` for a Supabase table write —
the rest of the app only depends on the context's public API
(`items`, `isInWatchlist`, `toggleWatchlist`, `addToWatchlist`, `removeFromWatchlist`).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run preview` — preview the production build
- `npm run lint` — lint the codebase
