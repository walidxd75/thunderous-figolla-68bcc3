# سبحة — Tasbih Counter

An interactive digital tasbih (Islamic prayer bead counter) built as a web application.

## What It Does

- Displays 99 beads arranged on a horizontal line across the screen
- Click anywhere on the page to advance the count
- Beads light up progressively with a colored glow as you count
- The displayed dhikr text and bead color change at three milestones:
  - 1–33: **الحمد لله** (green)
  - 34–66: **سبحان الله** (blue)
  - 67–99: **الله أكبر** (orange)
- A reset button (إعادة) clears the count to start over

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Inline CSS / Tailwind CSS 4 |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Running Locally

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:3000` (or port 8888 via Netlify CLI).

### With Netlify CLI (recommended)

```bash
npx netlify dev
```
