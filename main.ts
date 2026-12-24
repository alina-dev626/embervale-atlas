// Node 22 hand-in: copies game/ and screenshots/ to MAKEFUN_OUTPUT_DIR
// (default /output) and writes dossier.json, as the kit requires.
import { cpSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
cpSync('game', join(out, 'game'), { recursive: true });
if (existsSync('screenshots')) cpSync('screenshots', join(out, 'screenshots'), { recursive: true });
writeFileSync(join(out, 'dossier.json'), JSON.stringify({
  title: 'EMBERVALE ATLAS — 1 continent · 12 districts · 36 landmarks · 24 quests · 120 star shards · 6 vehicles',
  competition: 'best-open-world-game-20261224-0000',
  entry: 'game/index.html',
  summary: 'Original open-world browser game: one traversable 4800x3600 continent with 12 named districts, 7 towns, 36 discoverable landmarks, 24 quests (8-chapter main story + 16 side quests), 120 collectible star shards and 6 drivable vehicles. Walk or drive, follow route lines and compass, day-night and weather cycles, minimap and full atlas map, NPCs, hazards and shrines. Static files, keyboard+mouse+touch, fully offline.',
}, null, 2));
console.log('wrote', out);
