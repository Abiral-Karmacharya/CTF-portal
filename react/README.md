# MANIAC CTF Portal

A hacker-themed Capture The Flag portal built with React + Vite + Tailwind CSS.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx         # Sticky nav with timer + score
│   ├── ChallengeCard.jsx  # Individual challenge with flag input
│   └── Scoreboard.jsx     # Live rankings table
├── pages/
│   ├── Landing.jsx        # Hero page with typing effect
│   └── Challenges.jsx     # Challenge grid with progress bar
├── data/
│   ├── challenges.js      # Mock data (challenges + scoreboard)
│   └── api.js             # API layer (mock ↔ real backend toggle)
├── hooks/
│   └── useCTF.js          # useTypingEffect, useCountdownTimer, useCTFScore
├── App.jsx                # React Router setup
├── main.jsx               # Entry point
└── index.css              # Global styles + animations
```

## Connect Your Backend

1. Open `src/data/api.js`
2. Set `USE_MOCK = false`
3. Create a `.env` file:
   ```
   VITE_API_BASE=https://your-ctf-server.com
   ```

### Required Endpoints

| Method | Path            | Body / Response                                          |
|--------|-----------------|----------------------------------------------------------|
| GET    | /challenges     | `Challenge[]`                                            |
| POST   | /submit-flag    | Body: `{ challengeId, flag }` → `{ correct, message, points? }` |
| GET    | /scoreboard     | `ScoreboardRow[]`                                        |

### Challenge Object
```json
{
  "id": 1,
  "num": "01",
  "title": "GHOST SIGNAL",
  "category": "OSINT",
  "difficulty": "Easy",
  "points": 100,
  "description": "...",
  "hint": "..."
}
```

### Scoreboard Row
```json
{
  "rank": 1,
  "team": "MANIAC",
  "points": 1450,
  "solved": 4,
  "status": "online",
  "isUs": true
}
```

## Flags (Demo)

| Challenge       | Flag                         |
|-----------------|------------------------------|
| Ghost Signal    | `CTF{b4s3_64_d3c0d3r}`       |
| Kernel Panic    | `CTF{buff3r_0v3rfl0w_pwnd}`  |
| Midnight Cipher | `CTF{p4dd1ng_0r4cl3_w1ns}`   |
| Dark Web Node   | `CTF{sq1_ssrf_r3d1s_ch41n}`  |
| Zero Day        | `CTF{r3v3rs3_vm_m4st3r}`     |

## Build for Production

```bash
npm run build
npm run preview
```
