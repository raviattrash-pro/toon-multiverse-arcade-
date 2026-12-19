# Toon Nexus Arcade: The Great Cartoon Collision

A 5-in-1 retro cartoon arcade web app inspired by classic Hindi television dubs:
- **Shinchan** (Crayon Shin-chan)
- **Doraemon**
- **Kochikame** (Kameari Police Station)
- **Kiteretsu Daihyakka**
- **Dimensional Nexus Tournament** (4-Universe Tag-Team Crossover)

Built with **React 19**, **Vite 6**, **TypeScript**, **Tailwind CSS**, **Three.js**, and a **Web Audio API** synthesized chiptune sound engine.

---

## Features

- **Episode 1 — Shinchan: Kasukabe Chocobi Dash**: Action runner with Action Beam, Shiro Fetch, Buri Buri Stun, Misae Chase, and the Golden Guardian boss.
- **Episode 2 — Doraemon: 22nd-Century Gadget Escape**: Puzzle platformer with Anywhere Door, Bamboo Copter, Small Light, Air Cannon, and the Mecha-Gian boss.
- **Episode 3 — Kochikame: Ryotsu's Crazy Get-Rich Pursuit**: High-speed vehicular pursuit with Turbo Pedaling, Honda Berserk Motorbike Mode, Nakagawa Supercar Ramps, and the Golden Traffic Engine boss.
- **Episode 4 — Kiteretsu: Korosuke's Samurai Croquette Defense**: Wave defense & melee action with wooden katana combos, topknot whirlwind spins, croquette buffs, ancient scroll traps, and The Perfect Machine boss.
- **Episode 5 — Dimensional Nexus Tournament**: 2.5D tag-team arena brawler & boss rush against Mecha-Gian (piloted by Chief Ohara) and Nexus Prime.
- **Story & Comic Cutscenes**: Nostalgic Hindi dialogue quotes with English subtitles.
- **Synthesized Audio Engine**: Zero external audio files required; sound effects and music are generated in real time with the Web Audio API.
- **Universal Controls**: Desktop keyboard (`WASD` / Arrow keys / `Space` / `J` / `K` / `L` / `T`) plus an on-screen touch gamepad for mobile and tablets.
- **Local Persistence**: Saves high scores, unlocked bonus fighters, and collected Dimensional Fragments in `localStorage`.

---

## Quick Start

### Prerequisites
- Node.js 18+ and npm

### Install & Run
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`).

### Build for Production
```bash
npm run build
npm run preview
```

---

## Project Structure

```text
toon-multiverse-arcade/
├── public/
├── src/
│   ├── audio/          # Web Audio API synthesized sound engine
│   ├── components/     # Hub, cutscenes, CRT overlay, episode selector, gamepad
│   ├── data/           # Story and dialogue data
│   ├── games/          # 5 playable arcade episodes
│   ├── graphics/       # Anime rigs, background & character renderers
│   ├── narrative/      # Episode scripts
│   ├── three/          # Three.js 3D cartoon world helper
│   ├── types/          # TypeScript definitions
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Security & Secrets

This is a purely client-side arcade app. No API keys, tokens, or backend secrets are required or included.

## License

MIT
