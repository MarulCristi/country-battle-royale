# 🏆 Country Battle Royale 🏆

An animated, web-based battle simulator where countries face off as flag-covered "country balls," with a spin-the-wheel country picker, win-percentage combat, persistent stats, and a full tiered access system.

**🎮 Live demo:** [country-battle-royale.netlify.app](https://country-battle-royale.netlify.app)

## Features

### 🌍 Global Roster, Not Just Asia
The game now covers the whole world, grouped into five selectable regions:
- Americas
- Europe
- Asia + Australia
- Africa
- Worldwide (all continents combined)

### 🎮 Three-Screen Game Flow
The game is split across three connected screens, with navigation between them:
- **Country Wheel** – spin a canvas-drawn wheel to pick your first country, with a live "countries remaining" counter
- **Arrow Spinner** – spin an arrow to lock in your second country (result is also copied to your clipboard as an image)
- **Battle Arena** – watch the two picks fight it out, see win percentages, and check the leaderboard

### ⚔️ Battle System
- **Battle Modes**: Simple or Advanced, selectable from the top-right menu
- **Adjustable Battle Speed**: Slow / Medium / Fast slider
- **Win Mechanics**: countries start at 50% win probability; each victory adds win power, capping out over time
- **Animated Combat**: sword-clash effects, impact animations, and full-screen victory celebrations
- **AI-Style Commentary**: contextual battle commentary with percentages and strategic flavor text

### 🏅 Stats, Leaderboard & Country Management
- Live leaderboard ranked by wins and win rate, with persistent localStorage-based tracking
- **Country Elimination**: countries that keep losing get eliminated
- **Revive/Restore**: bring back a previously eliminated country
- **Remove Country**: manually hide countries you don't want in the rotation (capped at 50 removals in Worldwide mode on non-Ultimate tiers, unlimited on a single continent)
- **Reset All Stats** option to start fresh

### 🔐 Tiered Access System
Access is gated behind a key system (validated server-side via a Netlify function), with three tiers:
- **Free Trial** – Worldwide only, 3 battles per day, walks you through an enforced Wheel → Arrow → Battle sequence
- **Standard (€4.99)** – full features on a single continent or the whole world
- **Ultimate (€12.99)** – full features on all continents plus unlimited country removals

Keys are entered directly in-app and validated remotely; multiple Standard keys can be stacked to unlock additional continents.

### 🔊 Sound & Polish
- Master volume control with a floating sound widget
- A library of sound effects for different battle moments (explosions, lightning, tornado, tsunami, volcano eruption, victory fanfare, wheel spin, and more)
- In-app **Changelogs** modal showing recent updates
- Glass-morphism UI, gradient backgrounds, and Orbitron/Roboto Mono styling throughout

## How to Play

1. **Spin the Country Wheel** to select your first fighter
2. **Spin the Arrow** to lock in your second fighter
3. **Hit Battle** in the Arena and watch the animated fight unfold
4. **Read the commentary** explaining the outcome
5. **Check the leaderboard**, then start another battle

## Technical Details

- **Pure Web Technologies**: HTML5, CSS3, and vanilla JavaScript (no frontend framework)
- **Netlify Functions**: serverless backend used to validate access keys
- **Local Storage**: battle history, stats, removed/eliminated countries, and access tier all persist between sessions
- **Responsive Canvas Graphics**: the wheel and arrow spinners are drawn and animated on `<canvas>`
- **Deployed on Netlify**: [country-battle-royale.netlify.app](https://country-battle-royale.netlify.app)

## Setup (local)

1. Clone or download the repository
2. Open `wheel-screen.html` (or `index.html`) in a modern browser
3. For the access-key flow to work locally, you'll need the Netlify Functions running (`netlify dev`) since key validation happens server-side

---

*A country-vs-country battle simulator with wheel-based selection, tiered access, and persistent stats.*
