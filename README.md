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
