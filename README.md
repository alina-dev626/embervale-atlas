# EMBERVALE ATLAS — 1 traversable continent (4800×3600) · 12 named districts · 36 discoverable landmarks · 24 quests (8-chapter main story + 16 side quests) · 120 star shards · 6 drivable vehicles · 7 towns

![make.fun](https://make.fun/badge/best-open-world-game-20261224-0000.svg)
![rank](https://make.fun/badge/best-open-world-game-20261224-0000/alina-dev626/embervale-atlas/rank.svg)
![reward](https://make.fun/badge/best-open-world-game-20261224-0000/alina-dev626/embervale-atlas/reward.svg)

Entry for the [Make the best open world game](https://make.fun/bounty/best-open-world-game-20261224-0000)
bounty on [make.fun](https://make.fun).

A complete, original open-world game that plays offline in a browser from
static files — one self-contained `game/index.html`, no external assets, no
network. Every district, road, building, NPC, sound and spark is generated
by that file from a deterministic seed (shown in the HUD; same seed = same
continent).

**The story.** The Ember Atlas — the map that held the twelve districts of
Embervale together — has shattered into star shards, and its eight
story-pages have scattered to lighthouses, shrines, ruins and observatories.
You are Wren the cartographer: walk or drive the whole continent, follow the
golden route line, recover the pages, help the townsfolk, and rebind the
Atlas before the starfall fades.

## The world (all counts are real and playable)

- **1 continent, 4800×3600 world units**, crossable on foot or by vehicle,
  with **12 named districts**, each with its own biome palette and decor:
  Frost Peaks, Starfall Highland, Crystal Caves, Ember Canyon, Pinewood
  Reach, Kingsmere Old Town, Lake Country, Salt Flats, Ember Harbour,
  Golden Fields, Mirefen Marsh and Sunscar Desert.
- **7 towns** (Port Ember, Pine Hollow, Kingsmere, Lakeshore, Wheatford,
  Oasis of Bells, Frostgate) with ~70 roofed buildings — houses, shops and
  inns — connected by a drawn **road network** with bridges over the river.
- **36 named landmarks** (lighthouses, towers, shrines, bridges, ruins,
  windmills, observatories, a statue, a giant pine…), three per district.
  Walk up to one to discover it: toast, +40 XP, and its map pin fills in.
- **24 quests**: an **8-chapter main story chain** (deliver/visit/collect
  story beats from the Sailor Shrine to the Starfall Observatory) plus
  **16 side quests** offered by named townsfolk. Quest tracker HUD, golden
  route line with distance, compass arrow, coin/XP rewards, and a full
  quest log (Q). Finishing chapter 8 shows the win screen — then free-roam.
- **120 collectible star shards** seeded across the continent, with a HUD
  counter; each is worth coins and XP.
- **6 drivable vehicles** parked in towns (Ember Cart, Pine Runner,
  Kingsmere Coach, Lakeshore Skiff-Car, Wheatford Wagon, Dune Comet), each
  with its own speed, handling feel and colour. **E** to enter/exit; roads
  give a speed bonus, dust trails behind you, headlights glow at night.
- **28 named NPCs** wandering their towns with speech lines, plus deer,
  rabbits, foxes and goats; ~1,500 trees/rocks/cacti/crystals/reeds with
  building and world collision; a river and lake you wade slowly (bridges
  are faster); **thorn patches** that wound you; **shrines and inns** that
  heal; respawn at the nearest shrine if your health hits zero.
- **Day–night cycle** with dusk lighting, lit windows, lamps and lighthouse
  glows; **weather cycle** (clear / rain / fog, snow in the Frost Peaks)
  with a Weather button; drifting cloud shadows; particles for pickups,
  discoveries, quest completions and driving dust.
- **HUD**: health/stamina/XP bars, level, coins, shards, landmarks, quests,
  score, minimap with roads/landmarks/route, compass arrow, clock, weather,
  district name and seed. **Full atlas map (M)** shows all 12 districts, 36
  landmarks, towns, vehicles, your route and the quest target.
- **3 difficulties** (Story / Explorer / Expedition) scaling hazard damage;
  synthesised WebAudio sound effects with a mute button; responsive layout
  with a touch joystick and buttons on mobile.

## How to play

- **Walk** WASD / arrow keys · **Sprint** SHIFT (drains stamina)
- **Interact / talk / enter & exit vehicle** E · **Waypoint** mouse click
  (teal route line) · **Map** M · **Quest log** Q · **Pause** P ·
  **Restart** R · **Help** H
- Follow the golden dashed route and compass arrow to the quest target,
  press E there to complete it. Talk to townsfolk to accept side quests.

Play locally: `node serve.ts`, then open the printed address — or just open
`game/index.html` in a browser.
Hand in: `MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and
`screenshots/` and writes `dossier.json`.

URL parameters (real game state, handy for screenshots):
`?shot=start|town|drive|map|quest`, `?at=<landmarkId 0–35>`, `?drive=1`,
`?quest=<main chapters already done 0–8>`, `?map=1`, `?time=<hour>`,
`?weather=clear|rain|fog`, `?seed=<n>`, `?auto=1`, `?difficulty=story|explorer|expedition`.

## Screenshots

1. `screenshots/1-start.png` — start screen: title, spec counts, story,
   controls and difficulty over the living harbour world.
2. `screenshots/2-town-quest.png` — on foot in Kingsmere: quest tracker,
   golden route to the Bell Tower, minimap, NPCs, buildings and a vehicle.
3. `screenshots/3-driving.png` — driving the Dune Comet at dusk past the
   Dune Observatory: speedometer, headlights, dust, route and HUD.
4. `screenshots/4-map.png` — the full Ember Atlas map: 12 districts,
   36 landmarks, towns, roads, route line and quest target.

MIT licensed. Original work; no external assets.
