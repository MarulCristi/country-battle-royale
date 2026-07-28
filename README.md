# Country Battle Royale

Countries fight each other as flag-covered "country balls." Spin a wheel to pick your first fighter, spin an arrow for the second, then watch them battle based on win percentages that grow over time.

**Live demo:** [country-battle-royale.netlify.app](https://country-battle-royale.netlify.app)

## How it plays

1. Spin the Country Wheel to lock in fighter one
2. Spin the Arrow for fighter two (auto-copied to your clipboard as an image)
3. Hit Battle and watch the fight, complete with commentary
4. Check the leaderboard, run it back

Regions: Americas, Europe, Asia + Australia, Africa, or Worldwide (everyone).

## What's in it

- **Combat** — Simple or Advanced modes, adjustable speed, sword-clash animations, win-power that builds with every victory
- **Stats** — persistent leaderboard, elimination for repeat losers, revive/remove countries manually
- **Sound** — full effects library (explosions, tornado, tsunami, victory fanfare), master volume widget
- **Access tiers** — Free (Worldwide, 3 battles/day), Standard €4.99 (one continent or worldwide), Ultimate €12.99 (everything, unlimited removals). Keys validate server-side via a Netlify function and can be stacked.

## Stack

Vanilla HTML/CSS/JS, no framework. Canvas for the wheel and arrow. Netlify Functions for key validation. Everything else — stats, tier, removed/eliminated countries — lives in localStorage.

## Secret
If you actually read this, put this code to get access to the full app: ULT-FR8F8T4JJZHH

## Running it locally

```
git clone https://github.com/MarulCristi/country-battle-royale
```

Open `index.html` in a browser. Key validation needs the Netlify function running:

```
netlify dev
```
