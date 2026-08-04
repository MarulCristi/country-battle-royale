# Country Battle Royale

Country Battle Royale is an interactive geography game where flag-covered country balls fight, conquer territory, and reshape a persistent world map.

Spin the Country Wheel to choose an attacker, spin the Arrow to choose a geographic direction, and follow the line from the attacker's fixed mainland origin until it reaches the first territory currently owned by another country. The selected countries then fight in the Battle Arena, and the winner's result is applied to the map.

**Live demo:** [country-battle-royale.netlify.app](https://country-battle-royale.netlify.app)

## How it plays

1. Spin the **Country Wheel** to choose the attacking country.
2. Spin the **Arrow** to generate its attack direction.
3. Review the route on the zoomable **Attack Map**. The first owned territory hit becomes the defender.
4. Continue to the **Battle Arena** and watch the countries fight with commentary, animated attacks, and sound effects.
5. Select **See on Map** to apply the result, update territory ownership, and continue the battle royale.

The playable regions are **Americas**, **Europe**, **Asia + Australia**, **Africa**, and **Worldwide**.

## Map and territory system

- Interactive Leaflet map with zooming, country search, visible borders, country labels, and current-owner colors
- Country geometry loaded from world border data and normalized for mainland centers, multipart countries, and the international date line
- Directional ray tracing from each attacker's fixed origin to the first territory it hits
- Conquered and divided land participates in future attack detection as part of its current owner
- Territory transfer settings of **100%**, **75%**, **50%**, **25%**, or **Random**
- Connected territorial growth based on distance, so winners expand from the side closest to their existing land
- Full conquests visually join bordering territories where possible, while overseas territories retain separate labels
- Persistent territory maps and cached division results stored locally for faster loading
- Current territory percentages, country rankings, and hideable ranking controls
- Search for a country and zoom directly to it
- Restore eliminated countries or reset statistics for one or multiple continents

## Battle features

- **Simple** and **Advanced** battle modes
- Adjustable battle speed and evolving win percentages
- Country-specific attacks and randomized commentary
- Full-screen environmental effects including explosions, lightning, storms, volcanoes, dragon fire, and tsunamis
- Persistent wins, losses, win percentages, eliminations, and rankings
- Manual country removal and revival controls

## Automatic Battle Royale

Automatic Battle Royale runs the complete loop without requiring a click on every screen. It automatically spins the wheel, spins the arrow, shows the attack route, starts the battle, applies the result, and begins the next round. Longer attack routes remain visible for longer than attacks between nearby countries.

Auto mode can be enabled or disabled from the Country Wheel or the desktop Attack Map.

## Sound and mobile support

- Shared master volume across screens
- Separate wheel mute control, so the wheel can be muted without disabling Battle Arena effects
- Normalized sound effects for explosions, tornadoes, tsunamis, lightning, volcanoes, impacts, and victory
- Responsive layouts and reduced controls for smaller phone screens
- Touch-friendly navigation, map zooming, and game controls

## Access tiers

- **Trial — Free:** Worldwide mode, 5 battles per day, and an enforced Wheel → Arrow → Map → Battle sequence
- **Standard — €4.99:** One continent or Worldwide, all standard features, and up to 50 manual removals
- **Ultimate — €12.99:** Every continent, all features, and unlimited removals

Access keys are validated server-side through a Netlify Function. Compatible Standard keys can be stacked to unlock additional continents.

## Stack

- Vanilla HTML, CSS, and JavaScript
- Canvas for the Country Wheel and Arrow Spinner
- Leaflet for the interactive map
- Turf.js for geometry, territory calculations, and attack detection
- TopoJSON/world-atlas country border data
- Web Audio API for battle and wheel sounds
- Netlify Functions for access-key validation
- `localStorage` for device-local statistics, settings, eliminations, territory history, and cached territory divisions

No frontend framework or build step is required.

## Running locally

Clone the repository:

```bash
git clone https://github.com/MarulCristi/country-battle-royale
cd country-battle-royale
```

Start the included local server:

```bash
node local-server.js
```

Then open [http://127.0.0.1:8080/](http://127.0.0.1:8080/). The local server serves the game, handles the favicon request, and exposes the same `/.netlify/functions/validateKey` route used by the app.

For local key validation, provide the same environment variables used by the Netlify Function:

```text
ULTIMATE=key-one,key-two
STANDARD_WORLD=key
STANDARD_AMERICAS=key
STANDARD_ASIA=key
STANDARD_EUROPE=key
STANDARD_AFRICA=key
```

They can be set in your terminal environment or placed in a local `keys.env` file before starting `local-server.js`. Do not commit real access keys.

Alternatively, run the project through the Netlify CLI:

```bash
netlify dev
```

## Secret

If you actually read this far, use this code to access the full app: `ULT-FR8F8T4JJZHH`

## Credits

Created by **CristiGeography**.

- [YouTube](https://www.youtube.com/@CristiGeography)
- [Discord](https://discord.gg/cristi)
- [cristi123business@gmail.com](mailto:cristi123business@gmail.com)
