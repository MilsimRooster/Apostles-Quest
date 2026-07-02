import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const css = readFileSync(join(root, "styles.css"), "utf8");
const js = readFileSync(join(root, "game.js"), "utf8");
const portraitFiles = [
  "apostle-peter-storybook.webp",
  "apostle-andrew-storybook.webp",
  "apostle-james-storybook.webp",
  "apostle-john-storybook.webp",
  "apostle-philip-storybook.webp",
  "apostle-bartholomew-storybook.webp",
  "apostle-thomas-storybook.webp",
  "apostle-matthew-storybook.webp",
  "apostle-james-the-less-storybook.webp",
  "apostle-thaddaeus-storybook.webp",
  "apostle-simon-the-zealot-storybook.webp",
  "apostle-judas-iscariot-storybook.webp",
  "apostle-matthias-storybook.webp",
  "apostle-paul-storybook.webp",
];

const checks = [
  ["storybook hero asset exists", existsSync(join(root, "assets", "storybook-galilee-hero.webp"))],
  ["peter portrait asset exists", existsSync(join(root, "assets", "apostle-peter-storybook.webp"))],
  ["title scene uses raster hero", css.includes("assets/storybook-galilee-hero.webp")],
  ["mobile map has compact class styling", css.includes(".journey-map.compact-map")],
  ["mobile map hides the wide path", css.includes(".journey-map.compact-map .map-path")],
  ["journey stop labels are not rendered in the map layer", !js.includes("class=\"stop-label\"")],
  ["journey stop markers keep accessible labels", js.includes("aria-label=\"${escapeAttr(stop.label)}\"")],
  ["apostle portraits support raster assets", js.includes("image: \"assets/apostle-peter-storybook.webp\"")],
  ["card template uses art-card class", js.includes("art-card")],
  ...portraitFiles.map((file) => [`${file} exists`, existsSync(join(root, "assets", file))]),
  ...portraitFiles.map((file) => [`${file} is referenced`, js.includes(`image: "assets/${file}"`)]),
];

const failures = checks.filter(([, passed]) => !passed);

if (failures.length) {
  console.error("Polish validation failed:");
  for (const [name] of failures) {
    console.error(`- ${name}`);
  }
  process.exit(1);
}

console.log("Polish validation passed.");
