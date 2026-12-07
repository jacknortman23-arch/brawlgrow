# Brawl Grow

Pets that grow when YAWOOZEE and cozzlo win ranked, built on the [brawl-ranked2](https://github.com/yawoozee/brawl-ranked2) stats.

## The pets

- **Crownie** (duo pet): eats every ranked win
- **Gemmy**: Gem Grab · **Kickers**: Brawl Ball · **Starla**: Bounty · **Bonk**: Knockout · **Ember**: Hot Zone · **Vault**: Heist

Each one goes Egg → Baby → Kid → Teen → Adult → **LEGEND** (maxed). Every stage gets cooler: ears and tails grow, then patterns, mode gear (gem, ball, star, gloves, flame, loot bag), wings and sparkles, and finally a crown and a glowing aura.

## How they grow

- Win: **10 XP**. Losses and draws give nothing.
- Bonus per duo player in that win: **S grade +5**, **A grade +2**.
- Mode pets max at **500 XP**; Crownie maxes at **2,500 XP**.
- The page remembers what stage each pet was at the last time you looked and pops a banner when one has grown.

Settings live at the top of the script in `docs/index.html` (`WIN_XP`, `GRADE_BONUS`, `MODE_STEPS`, `DUO_STEPS`).

## Data

Reads `https://yawoozee.github.io/brawl-ranked2/battles.json` live and refreshes every 5 minutes, so nothing needs to run here. `docs/battles.json` is a fallback copy only.

## Hosting

GitHub Pages → Deploy from branch → `main` / `docs`.
