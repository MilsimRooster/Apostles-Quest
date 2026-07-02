# Apostle Quest Storybook Art Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add warm storybook art and mobile map polish to the static Apostle Quest game.

**Architecture:** Keep the app as plain HTML, CSS, and JavaScript. Store generated raster art under `assets/`, reference it from CSS and `game.js`, and retain inline SVG portrait generation as a fallback for apostles without raster portraits.

**Tech Stack:** Static HTML, CSS, JavaScript, local WebP assets, Node-based static validation.

---

### Task 1: Static Polish Validator

**Files:**
- Create: `tests/validate-polish.mjs`

- [ ] **Step 1: Write the failing validator**

```js
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const css = readFileSync(join(root, "styles.css"), "utf8");
const js = readFileSync(join(root, "game.js"), "utf8");

const checks = [
  ["storybook hero asset exists", existsSync(join(root, "assets", "storybook-galilee-hero.WebP"))],
  ["peter portrait asset exists", existsSync(join(root, "assets", "apostle-peter-storybook.WebP"))],
  ["title scene uses raster hero", css.includes("assets/storybook-galilee-hero.WebP")],
  ["mobile map has compact class styling", css.includes(".journey-map.compact-map")],
  ["mobile map hides the wide path", css.includes(".journey-map.compact-map .map-path")],
  ["apostle portraits support raster assets", js.includes("image: \"assets/apostle-peter-storybook.WebP\"")],
  ["card template uses art-card class", js.includes("art-card")],
];

const failures = checks.filter(([, passed]) => !passed);

if (failures.length) {
  console.error("Polish validation failed:");
  for (const [name] of failures) console.error(`- ${name}`);
  process.exit(1);
}

console.log("Polish validation passed.");
```

- [ ] **Step 2: Run it and confirm RED**

Run: `node tests/validate-polish.mjs`

Expected: failure naming the missing assets and code references.

### Task 2: Add Project Art Assets

**Files:**
- Create: `assets/storybook-galilee-hero.WebP`
- Create: `assets/apostle-peter-storybook.WebP`

- [ ] **Step 1: Copy the generated hero and Peter artwork into `assets/`**

Run: `New-Item -ItemType Directory -Force assets; Copy-Item <hero-source> assets/storybook-galilee-hero.WebP; Copy-Item <peter-source> assets/apostle-peter-storybook.WebP`

- [ ] **Step 2: Confirm the files exist**

Run: `Get-ChildItem assets`

Expected: both WebP files are present and non-empty.

### Task 3: Wire Storybook Art Into UI

**Files:**
- Modify: `styles.css`
- Modify: `game.js`

- [ ] **Step 1: Replace title scene CSS with raster hero treatment**

Use `assets/storybook-galilee-hero.WebP` as the visual base for `.title-scene`, add subtle overlays for readability, and hide the old decorative CSS-only sun/city/path children.

- [ ] **Step 2: Add Peter raster portrait support**

Add `image: "assets/apostle-peter-storybook.WebP"` to Peter's apostle data. Update `cardTemplate` so apostles with `image` render an `<img>` inside `.portrait.art-card`, while other apostles keep the existing inline SVG fallback.

- [ ] **Step 3: Add compact mobile map rendering**

In `renderMap()`, add `compact-map` to `.journey-map` and render a current/next progress rail when mobile media queries apply. Preserve desktop stop rendering.

### Task 4: Verify

**Files:**
- Test: `tests/validate-polish.mjs`

- [ ] **Step 1: Run the validator**

Run: `node tests/validate-polish.mjs`

Expected: `Polish validation passed.`

- [ ] **Step 2: Run browser checks**

Open `index.html` locally and check desktop and mobile widths. The title scene should show the storybook landscape, Peter's hint card should use the raster art, and the map should fit on mobile without crowding.
