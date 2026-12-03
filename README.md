# 🐟 Tuna Weather App

> Weather + the stories of every place.

A fully free-to-host Progressive Web App (PWA) combining real-time weather data with "On This Day" historical events for any city in the world.

**Live demo:** https://tuna-weather-app.vercel.app

---

## Stack

| Layer | Technology | Hosting |
|---|---|---|
| Frontend | React 18 + Vite + Tailwind CSS | Vercel (free) |
| API | Node.js serverless functions (`frontend/api/`), no dependencies | Vercel (free), same project |
| Weather | Open-Meteo API | keyless / free |
| Geocoding | Open-Meteo Geocoding + Nominatim | keyless / free |
| History | Wikimedia "On This Day" API | keyless / free |

---

## Project Structure

```
tuna-weather-app/
├── backend/               ← first FastAPI version, not used in production (see below)
└── frontend/              ← the Vercel project's root directory
    ├── api/
    │   ├── weather.js     ← GET /api/weather (forecast, AQI, alerts, geocoding)
    │   ├── history.js     ← GET /api/history ("On This Day")
    │   └── _lib/          ← shared helpers (not routes)
    ├── public/
    │   ├── manifest.json  ← PWA manifest
    │   └── sw.js          ← Service worker
    ├── src/
    │   ├── App.jsx        ← Root component
    │   ├── main.jsx       ← Entry point + SW registration
    │   ├── index.css      ← Global styles + animations
    │   ├── i18n/          ← EN + PT translations
    │   ├── context/       ← Zustand store (unit, language, cities)
    │   ├── hooks/         ← useWeather, useGeolocation
    │   ├── utils/         ← weather helpers, unit conversion
    │   └── components/
    │       ├── primitives/   ← Glass, Tone, AppMark
    │       ├── icons/        ← WeatherIcons, UIGlyphs
    │       ├── mascot/       ← TunaFish (5 poses)
    │       ├── backgrounds/  ← 4 weather backgrounds
    │       ├── mobile/       ← 7 mobile section components
    │       ├── desktop/      ← Rail, Hero, HourlyStrip, Aside
    │       ├── states/       ← Splash, Skeleton, EmptyStates
    │       └── layout/       ← MobileLayout, DesktopLayout
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## Local Development

```bash
cd frontend
npm install
npx vercel dev
# App and API at http://localhost:3000
```

`vercel dev` runs the Vite app and the `/api` functions together. It needs the [Vercel CLI](https://vercel.com/docs/cli) linked to the project once (`npx vercel link`).

`npm run dev` starts only the Vite app, at http://localhost:5173. The app then calls `/api` on the same port, which isn't there. To use another API, put its URL in `.env.local` as `VITE_API_URL` (copy `.env.example`).

---

## Deployment

The frontend and the API are one Vercel project, with **Root Directory** set to `frontend`.

- **Production:** every push to `main` deploys https://tuna-weather-app.vercel.app.
- **Previews:** every pull request gets its own preview URL, posted on the PR by the Vercel bot.

No environment variables are needed. When `VITE_API_URL` isn't set, the app calls its own `/api` functions. The external APIs (Open-Meteo, Nominatim, Wikimedia) need no keys.

### The `backend/` folder

`backend/` holds the first version of the API, written in FastAPI for Render. Production doesn't use it, and it has no `/history` route, so "On This Day" doesn't work against it. The `gh-pages` deploy script in `frontend/package.json` is also left over from that setup.

---

## PWA — Add to Home Screen

On iOS Safari: Share → **Add to Home Screen**
On Android Chrome: Menu → **Add to Home Screen** / Install app

The app icons are SVG files in `frontend/public/icons/`.

---

## Features

- 🌤 **Real-time weather** — current temp, feels like, H/L, condition
- 🌅 **5-day forecast** — horizontal scroll with rain probability
- ⏱ **Hourly forecast** — sparkline chart with 12-hour outlook
- 🌞 **Astronomy** — sunrise, sunset, sun arc, daylight remaining
- 🍃 **Health Score** — UV + AQI + humidity + wind → 0-100 score
- 📰 **On This Day** — 3 historical events from Wikimedia, date-selectable
- 🗺 **Auto-detect location** — browser geolocation → Nominatim reverse geocode
- 🌡 **°C / °F toggle** — animated pill switch, persists across sessions
- 🇵🇹/🇬🇧 **Language** — English + Portuguese, one-tap flag switch
- 📱 **PWA** — Add to Home Screen, offline support (stale-while-revalidate)
- 🌙 **4 dynamic backgrounds** — clear-day, sunset, rainy, clear-night
- 🐟 **Tuna mascot** — 5 animated poses for all empty/error states

---

## Architecture Notes

### Caching (Two-Layer)

```
Browser localStorage (shown at once, refreshed in the background)
  → Vercel edge cache (Cache-Control s-maxage on /api responses)
    → Open-Meteo / Wikimedia APIs
```

### Health Score Formula

```python
score = UV_score * 0.25 + AQI_score * 0.40 + Humidity_score * 0.20 + Wind_score * 0.15

UV_score       = max(0, 100 - uv_index * 9)
AQI_score      = max(0, 100 - european_aqi * 0.6)
Humidity_score = max(0, 100 - abs(humidity - 57.5) / 57.5 * 80)
Wind_score     = max(0, 100 - abs(wind_kmh - 15) / 40 * 60)
```

---

*made with cold currents.*
