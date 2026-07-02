import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";

const root = process.cwd();
const html = readFileSync(join(root, "new-testament-trail.html"), "utf8");
const css = readFileSync(join(root, "nt-styles.css"), "utf8");
const js = readFileSync(join(root, "nt-game.js"), "utf8");

const dataSource = js.slice(0, js.indexOf("const state ="));
const context = {
  card(title, group, place, reference, fact, lesson, question, answer, wrong, hint) {
    return { title, group, place, reference, fact, lesson, question, answer, wrong, hint };
  }
};

vm.runInNewContext(`${dataSource}
globalThis.studyCards = studyCards;
globalThis.newTestamentBooks = newTestamentBooks;`, context);

const cardGroups = new Set(context.studyCards.map(card => card.group));
const checks = [
  ["html page exists", existsSync(join(root, "new-testament-trail.html"))],
  ["css file exists", existsSync(join(root, "nt-styles.css"))],
  ["js file exists", existsSync(join(root, "nt-game.js"))],
  ["html links css", html.includes('href="nt-styles.css')],
  ["html links js", html.includes('src="nt-game.js')],
  ["links back to Apostle Quest", html.includes('href="index.html"')],
  ["uses local storybook visual asset", css.includes("assets/storybook-galilee-hero.webp")],
  ["has quest mode", html.includes('data-mode="quest"')],
  ["has teams mode", html.includes('data-mode="teams"')],
  ["has match mode", html.includes('data-mode="match"')],
  ["has books mode", html.includes('data-mode="books"')],
  ["has cards mode", html.includes('data-mode="cards"')],
  ["cards mode is labeled as flashcards", html.includes("Flip Card") && html.includes("Study Deck")],
  ["has at least 25 study cards", context.studyCards.length >= 25],
  ["mostly New Testament references", context.studyCards.every(card => !/Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|Samuel|Kings|Chronicles|Ezra|Nehemiah|Esther|Job|Psalms|Proverbs|Ecclesiastes|Isaiah|Jeremiah|Ezekiel|Daniel/i.test(card.reference))],
  ["covers Gospels", cardGroups.has("Gospels")],
  ["covers Parables", cardGroups.has("Parables")],
  ["covers Miracles", cardGroups.has("Miracles")],
  ["covers Resurrection", cardGroups.has("Resurrection")],
  ["covers Acts", cardGroups.has("Acts")],
  ["covers Letters", cardGroups.has("Letters")],
  ["covers Revelation", cardGroups.has("Revelation")],
  ["has all 27 New Testament books", context.newTestamentBooks.length === 27],
  ["starts with Matthew", context.newTestamentBooks[0] === "Matthew"],
  ["ends with Revelation", context.newTestamentBooks.at(-1) === "Revelation"],
  ["book progress does not reveal future book names before completion", js.includes("index < state.bookIndex || state.booksComplete ? escapeHtml(book) : index + 1")],
  ["books mode has completion lock", js.includes("booksComplete") && js.includes("if (state.booksComplete) return")],
  ["study card uses clear category banner", js.includes("card-banner") && !js.includes("symbolForGroup")],
  ["match clues use references and facts", js.includes("simpleMatchClue") && js.includes("${item.reference}: ${item.fact}")],
  ["no external network assets", !/(https?:)?\/\//.test(html.replace("https://milsimrooster.com/", "")) && !/(https?:)?\/\//.test(css)],
  ["no build dependency import", !js.includes("import ")],
];

const failures = checks.filter(([, passed]) => !passed);

if (failures.length) {
  console.error("New Testament Trail validation failed:");
  for (const [name] of failures) {
    console.error(`- ${name}`);
  }
  process.exit(1);
}

console.log("New Testament Trail validation passed.");
