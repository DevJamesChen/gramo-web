<div align="center">

# Gramo

### AI protein and nutrition coach

Gramo makes hitting your protein goal effortless. Describe a meal, snap a photo, or search the database, and your AI coach logs the calories and keeps you on track.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38BDF8?logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

</div>

![Gramo today view](docs/screenshots/today.png)

## Overview

Gramo is a complete product surface built as a single Next.js app: a daily tracker, a progress dashboard, a community feed, settings, and authentication. The app opens straight into the product rather than a marketing page. It is light themed, fully responsive, and every screen uses realistic copy. There is no Lorem Ipsum anywhere.

The whole experience runs on realistic mock data, so the flow is clickable end to end: log a meal three different ways, watch the totals update, review your week, and cheer on your friends.

## The product

The heart of Gramo is the daily tracker: a protein ring as the headline metric, calories and macros in clean bars, an AI coach that suggests how to close the gap, a meal diary, and three ways to log food (search, describe, or photo).

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/trends.png" alt="Gramo trends" />
      <p align="center"><sub><b>Trends.</b> Protein intake over 7, 14, and 30 days against your plan.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/feed.png" alt="Gramo community feed" />
      <p align="center"><sub><b>Community.</b> Stories, reactions, comments, and friends to follow.</sub></p>
    </td>
  </tr>
</table>

![Gramo settings](docs/screenshots/settings.png)

## AI features

Gramo leads with an AI coach and three logging paths. All three are wired into the same state, so the ring, macros, and diary react the moment you log.

- **Gramo Coach.** Reads your live protein gap and suggests the best high-protein combos to close it, each tappable to log instantly. The suggestions adapt as the gap shrinks.
- **Describe your meal.** Type what you ate in plain language ("grilled chicken with rice and broccoli") and Gramo extracts the foods, then you log them.
- **Gramo Vision.** Snap or upload a meal photo. The AI recognizes the dish, estimates the calories and protein from the foods it sees, and logs it with one tap.

## Highlights

- **A real tracker.** Animated protein ring, calorie and macro bars, a meal-grouped diary with add and remove, and totals that count up and down live.
- **Trends dashboard.** A protein-intake bar chart across 7, 14, and 30 days with a goal line from your muscle-gain plan, per-day hit or miss coloring, hover details, and summary stats (days on goal, average, best day, streak).
- **Community feed.** Story rings, achievement-card posts, multi-emoji reactions with a hover picker, double-tap to react, comment previews with an inline composer, and a suggested-to-follow card.
- **Working auth.** Split screen sign in and sign up with Google and Apple buttons, inline validation, plan-aware deep linking, and a flow that routes into the app.
- **Considered and accessible.** Real buttons, keyboard-friendly inputs, and motion that respects `prefers-reduced-motion`.

## Tech stack

- [Next.js 16](https://nextjs.org) with the App Router and Turbopack
- React 19 and TypeScript 5
- Tailwind CSS v4
- [shadcn/ui](https://ui.shadcn.com) on Base UI (Button, Input, Label, Tabs, Switch, Dropdown Menu)
- [Inter](https://rsms.me/inter/) for type, with emoji used in place of icons

## Getting started

```bash
npm install
npm run dev      # http://localhost:4321
```

Other scripts:

```bash
npm run build    # production build and type check
npm run lint     # eslint
npm start        # serve the production build on http://localhost:4321
```

> The dev and start servers are pinned to port 4321. Port 3000 is intentionally avoided.

## Routes

| Route | Rendering | Description |
| --- | --- | --- |
| `/` | Static | Today: protein ring, macros, AI coach, diary, and food logging by search, description, or photo |
| `/trends` | Static | Protein intake over 7, 14, and 30 days against your plan |
| `/feed` | Static | Community feed: stories, posts, reactions, comments, and follows |
| `/settings` | Static | Goals, profile, notifications, and billing |
| `/sign-in` | Static | Split screen sign in with email or OAuth |
| `/sign-up` | Dynamic | Sign up, reads `?plan=free\|pro\|coach`; submitting routes into the app |

## Structure

```
src/
  app/
    layout.tsx                 # fonts, metadata, light theme
    globals.css                # design tokens, keyframes, utilities
    (app)/
      layout.tsx               # sidebar + topbar shell
      page.tsx                 # Today
      trends/page.tsx          # Trends
      feed/page.tsx            # Community
      settings/page.tsx        # Settings
    sign-in/, sign-up/         # auth routes
  components/
    emoji.tsx
    tracker/                   # ring, macro bars, AI coach, photo scan, today tracker
    progress/                  # protein chart, trends client
    feed/                      # social feed
    dashboard/                 # sidebar, topbar, shell
    auth/                      # auth shell, forms, shared auth UI
    ui/                        # shadcn primitives
  lib/
    tracker-data.ts            # foods, goals, AI parsing and recognition
    feed-data.ts               # stories, posts, suggestions
    progress-data.ts           # plan and daily history
docs/
  screenshots/                 # README images
```

## Theming

The palette lives as CSS variables in [`src/app/globals.css`](src/app/globals.css). It follows an Airbnb-influenced light system: near-black ink, warm grey neutrals, subtle borders, and ink-colored input focus. A single lime `--brand` accent is reserved for primary actions and the protein ring. Change that one value to reskin the app.

## Notes

The AI features are simulated for the demo. Coach suggestions and meal parsing run on the local food database, and photo recognition maps an uploaded image to a curated dish rather than calling a vision model. The UI and data flow are built so a real model drops in cleanly. Auth and all data are mock; nothing calls a backend.

## License

[MIT](LICENSE)
