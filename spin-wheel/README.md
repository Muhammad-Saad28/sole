# SOLEFRESH — Spin & Win

A standalone, interactive promotional Spin Wheel mini web application built for **SOLEFRESH** using pure HTML5, CSS3, and Vanilla JavaScript.

## File Structure

```text
spin-wheel/
├── index.html          # Semantic single-page layout and result modal
├── style.css           # SOLEFRESH dark-navy & electric-volt glassmorphic styling
├── script.js           # Wheel rendering, weighted selection, daily limits, and history
├── README.md           # Documentation
└── assets/
    └── logo.jpeg       # Official SOLEFRESH brand logo
```

## How to Run

No build tools, Node.js, or backend server are required.

1. Open `spin-wheel/index.html` directly in any modern web browser.
2. Click **SPIN** to spin the wheel.

## Prize Configuration

Prizes are defined in the centralized `CONFIG.segments` array at the top of `script.js`. Each segment includes:

- `id`: Unique identifier (`card`, `better-luck`, `try-again`, `free`)
- `label`: Display name used in spin history
- `isWin`: Boolean indicating whether the outcome counts toward the daily win limit
- `weight`: Relative probability weight
- `title` & `message`: Text displayed in the result modal

## Probability Configuration

Selection uses weighted random sampling (`selectPrizeSegment()` in `script.js`). Adjust the `weight` property on any segment in `CONFIG.segments` to change its relative likelihood.

Default weights:
- `CARD` (Win): `20`
- `FREE` (Win): `15`
- `BETTER LUCK NEXT TIME` (Non-win): `35`
- `TRY AGAIN` (Non-win): `30`

## Daily Winning Limit Logic

- Visitors can win a maximum of **3** times per local calendar day (`CONFIG.dailyWinLimit = 3`).
- `CARD` and `FREE` count as winning results.
- `BETTER LUCK NEXT TIME` and `TRY AGAIN` are non-winning results.
- Before each spin, `selectPrizeSegment()` checks the daily win count. Once 3 wins are reached, winning segments are excluded from the selection pool so only non-winning outcomes can be selected.
- The counter resets automatically when the local calendar date (`YYYY-MM-DD`) changes.

## LocalStorage Behavior

Two keys are stored in `localStorage`:
- `solefresh_spin_daily_v1`: `{ date: "YYYY-MM-DD", wins: number }`
- `solefresh_spin_history_v1`: Array of spin entries (`{ id, label, isWin, timestamp }`), newest first (capped at 50 entries).

Invalid or corrupted `localStorage` data is safely handled and reset to defaults.

## Known Limitations

- **Client-side enforcement only:** Because this is a frontend-only application with no backend or database, `localStorage` is not tamper-proof. Users who clear browser storage or edit `localStorage` values can reset their daily counter.
