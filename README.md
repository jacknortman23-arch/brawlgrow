# Grow a Hero

Pets that grow when YAWOOZEE and cozzlo win ranked, built on the [brawl-ranked2](https://github.com/yawoozee/brawl-ranked2) stats.

## The pets

- **King** (duo pet): eats every ranked win
- **Prizm**: Gem Grab · **Striker**: Brawl Ball · **Marshal**: Bounty · **Scope**: Knockout · **Zoner**: Hot Zone · **Stash**: Heist

Each one goes Egg → Baby → Kid → Teen → Adult → its own final title (maxed):

| Pet | Final stage |
|---|---|
| King | UNDISPUTED |
| Prizm | CRYSTAL WARLORD |
| Striker | GOLDEN BOOT |
| Marshal | MOST WANTED |
| Scope | NO SCOPE |
| Zoner | IN THE ZONE |
| Stash | BIG BANK |

Change them with `legend:` on each pet in `docs/index.html`. Every stage gets cooler: ears and tails grow, then patterns, mode gear (gem, ball, star, gloves, flame, loot bag), wings and sparkles, and finally a crown and a glowing aura.

## Reset

Pets started from zero on **Dec 7, 2026 at 11:54 AM Pacific**. Only wins after that count. To reset again, change `START` at the top of the script in `docs/index.html`.

## Custom pet art

Drop images in `docs/pets/<pet>/<stage>.png`:

| Pet | Folder |
|---|---|
| King | `duo` |
| Prizm | `gemGrab` |
| Striker | `brawlBall` |
| Marshal | `bounty` |
| Scope | `knockout` |
| Zoner | `hotZone` |
| Stash | `heist` |

Stages are numbered `0` Egg, `1` Baby, `2` Kid, `3` Teen, `4` Adult, `5` LEGEND. For example, King's legend form is `docs/pets/duo/5.png`. Square PNGs with transparent backgrounds look best. Any image that's missing uses the built-in drawing.

### 3D models

A `.glb` file (Meshy's GLB export) in the same spot, like `docs/pets/duo/5.glb`, shows as a spinning 3D model instead. Clicking a pet opens a big version you can drag to spin. Animations in the file play automatically. The page uses a 3D model if there is one, then an image, then the drawing. Keep each file under about 10 MB so the page loads fast. Meshy exports are often 50–100 MB, so shrink them first, e.g. `npx @gltf-transform/cli optimize in.glb out.glb --compress false --texture-compress webp --texture-size 1024 --simplify-ratio 0.05` (no meshopt/Draco, so the page needs no extra decoders).

## How they grow

- Win: **10 XP**.
- Any game, win or lose: **+5** for each duo player with an S grade, **+2** for each A.
- **Rare-mode boost:** a mode hero's XP is multiplied by (average XP earned per mode ÷ XP earned in its mode, across all tracked games), rounded to 0.5 and kept between 1× and 4×. It's recalculated from your whole ranked history every time the page loads, so since Heist is rare and hard to win, Stash earns about 3× per game; common modes stay at 1×. King always gets the normal amount.
- Mode heroes: Baby 65 · Kid 175 · Teen 350 · Adult 575 · **Final 800 XP**.
- King: Baby 300 · Kid 850 · Teen 1,700 · Adult 2,850 · **Final 4,800 XP**.
- These targets come from your average of ~33 ranked games a day (~1,000 a season): the max is about 85% of what an average season earns, so playing your usual amount maxes everyone with a few days to spare.
- Hatching an egg takes about 6 wins in that mode (about 24 wins for King).
- The page remembers what stage each hero was at the last time you looked. When one has grown, a full-screen cutscene plays: the old form shakes, flashes, and the new form bursts out (gold title for final forms). Several level-ups play one after another.
- Preview any cutscene by adding `#hatch=<pet id>` (egg → baby) or `#hatch=<pet id>:<stage 1-5>` to the URL, e.g. `#hatch=bounty:5`.

Settings live at the top of the script in `docs/index.html` (`WIN_XP`, `GRADE_BONUS`, `MODE_STEPS`, `DUO_STEPS`).

## Data

Reads `https://yawoozee.github.io/brawl-ranked2/battles.json` live and refreshes every 5 minutes, so nothing needs to run here. `docs/battles.json` is a fallback copy only.

## Hosting

GitHub Pages → Deploy from branch → `main` / `docs`.

## Seasons and the Locker

- Each season lasts one month. **Season 1** runs Dec 7, 2026 → Jan 7, 2027. Only games inside a season feed that season's heroes.
- When a season ends, its heroes are kept in the **Locker** with every stage you reached (each stage is a "style"), and the next season's heroes start from eggs.
- The Locker is rebuilt from the ranked data every time, so it's the same on every device. Click any unlocked style to view it in 3D with the date you unlocked it.
- **Adding Season 2:** in `docs/index.html`, copy `S1_HEROES` to `S2_HEROES`, change names/legends/colors, set each `dir` to `pets/s2/<id>`, put the models in `docs/pets/s2/<id>/0.glb`…`5.glb`, and add the Season 2 line to `SEASONS` (a commented example is there).
- If a season ends before the next one is added, the main page shows the finished heroes with a "Season over" banner until the new season is added.

## Stories

Each hero has a story in `docs/stories.js`: an intro you can always read, plus one chapter per stage based on how that stage looks. A chapter unlocks when the hero reaches that stage, and the final form's chapter is the ending.

- **Heroes page:** the Stories section at the bottom shows each hero's latest chapter.
- **Click a hero:** the full story is at the bottom of its popup, with locked chapters marked 🔒.
- **Locker:** clicking a style shows that stage's chapter.
- **Hatch cutscene:** names the chapter you just unlocked.

For Season 2, add new heroes' stories to `stories.js` under each hero's id.
