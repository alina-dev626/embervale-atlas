import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

mkdirSync(outputDir, { recursive: true });

for (const name of ["game", "screenshots"]) {
  const src = join(repoDir, name);
  if (existsSync(src)) {
    cpSync(src, join(outputDir, name), { recursive: true });
  }
}

const dossier = {
  title:
    "EMBERVALE ATLAS — 1 continent · 12 districts · 36 landmarks · 24 quests · 120 star shards · 6 vehicles",
  competition: "best-open-world-game-20261224-0000",
  entry: "game/index.html",
  summary:
    "EMBERVALE ATLAS is a fully offline, static browser open-world game set on a single 4800x3600 continent divided into 12 districts with 7 towns, 36 landmarks, 24 quests, 120 collectible star shards, and 6 drivable vehicles. Explore on foot or by vehicle through a living day-night cycle with dynamic weather, consult the in-game map to plan routes between districts and landmarks, complete quests across the towns, and hunt down every star shard — all in one self-contained page with no server or network connection required.",
};

writeFileSync(join(outputDir, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n", "utf8");

console.log(outputDir);
