# Informal Attendance Calculator

A simple, no-backend attendance & provisional-marks tracker for IT-C, Sem III.

## What it does

- Pick one of 6 subjects (LA, OOP, CAO, FOME, DSPD, ESPM)
- Enter how many classes you've missed so far
- See your live attendance % against the 75% cutoff
- See your provisional marks based on the college's attendance-to-marks scale
- Type a target attendance % and see exactly how many classes you must attend to hit it

## Marks criteria

| Attendance | Marks |
|---|---|
| < 75% | 0 |
| 75–79% | 1 |
| 80–84% | 2 |
| 85–89% | 3 |
| 90–94% | 4 |
| ≥ 95% | 5 |

## Tech

Pure HTML/CSS/JS — no build step, no dependencies, no backend. Just open `index.html` in a browser.

## Files

```
attendance-calculator/
├── index.html    — page structure
├── style.css     — styling
├── script.js     — subject data + calculation logic
└── README.md
```

## Run locally

Just open `index.html` in any browser, or serve it:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy

Works out of the box on GitHub Pages, Netlify, or Vercel — no configuration needed.

## Note

Class-count totals are based on the Odd Semester 2026–27 academic calendar (1 Jul – 24 Oct), with public holidays, Tech Fest, and MSE-I already subtracted. This is an unofficial, self-maintained tool — not connected to any official attendance system.
