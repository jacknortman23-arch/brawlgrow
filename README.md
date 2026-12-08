# Brawl Grow

Pets that grow when YAWOOZEE and cozzlo win ranked, built on the [brawl-ranked2](https://github.com/yawoozee/brawl-ranked2) stats.

## The pets

- **Crownie** (duo pet): eats every ranked win
- **Gemmy**: Gem Grab · **Kickers**: Brawl Ball · **Starla**: Bounty · **Bonk**: Knockout · **Ember**: Hot Zone · **Vault**: Heist

Each one goes Egg → Baby → Kid → Teen → Adult → **LEGEND** (maxed). Every stage gets cooler: ears and tails grow, then patterns, mode gear (gem, ball, star, gloves, flame, loot bag), wings and sparkles, and finally a crown and a glowing aura.

## Reset

Pets started from zero on **Dec 7, 2026 at 11:54 AM Pacific**. Only wins after that count. To reset again, change `START` at the top of the script in `docs/index.html`.

## Custom pet art

Drop images in `docs/pets/<pet>/<stage>.png`:

| Pet | Folder |
|---|---|
| Crownie | `duo` |
| Gemmy | `gemGrab` |
| Kickers | `brawlBall` |
| Starla | `bounty` |
| Bonk | `knockout` |
| Ember | `hotZone` |
| Vault | `heist` |

Stages are numbered `0` Egg, `1` Baby, `2` Kid, `3` Teen, `4` Adult, `5` LEGEND. For example, Crownie's legend form is `docs/pets/duo/5.png`. Square PNGs with transparent backgrounds look best. Any image that's missing uses the built-in drawing.

### 3D models

A `.glb` file (Meshy's GLB export) in the same spot, like `docs/pets/duo/5.glb`, shows as a spinning 3D model instead. Clicking a pet opens a big version you can drag to spin. Animations in the file play automatically. The page uses a 3D model if there is one, then an image, then the drawing. Keep each file under about 10 MB so the page loads fast. Meshy exports are often 50–100 MB, so shrink them first, e.g. `npx @gltf-transform/cli optimize in.glb out.glb --compress false --texture-compress webp --texture-size 1024 --simplify-ratio 0.05` (no meshopt/Draco, so the page needs no extra decoders).

## How they grow

- Win: **10 XP**. Losses and draws give nothing.
- Bonus per duo player in that win: **S grade +5**, **A grade +2**.
- Mode pets: Baby 150 · Kid 400 · Teen 800 · Adult 1,200 · **LEGEND 1,800 XP** (about 145 wins in that mode).
- Crownie: Baby 600 · Kid 1,800 · Teen 3,500 · Adult 6,000 · **LEGEND 10,000 XP** (about 800 wins).
- Hatching an egg takes about 12 wins in that mode (about 48 wins for Crownie).
- The page remembers what stage each pet was at the last time you looked and pops a banner when one has grown.

Settings live at the top of the script in `docs/index.html` (`WIN_XP`, `GRADE_BONUS`, `MODE_STEPS`, `DUO_STEPS`).

## Data

Reads `https://yawoozee.github.io/brawl-ranked2/battles.json` live and refreshes every 5 minutes, so nothing needs to run here. `docs/battles.json` is a fallback copy only.

## Hosting

GitHub Pages → Deploy from branch → `main` / `docs`.
