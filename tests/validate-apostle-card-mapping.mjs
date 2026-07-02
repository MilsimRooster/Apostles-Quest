import { readFileSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";

const root = process.cwd();
const source = readFileSync(join(root, "game.js"), "utf8");
const prefix = source.slice(0, source.indexOf("const state ="));
const resolverSource = source.slice(
  source.indexOf("function normalizeAnswer"),
  source.indexOf("function renderScoreboard")
);
const context = {
  q(text, answer, wrong, category, hint) {
    return { text, answer, options: [answer, ...wrong], category, hint };
  },
  shuffle(items) {
    return [...items];
  },
};

vm.runInNewContext(
  `${prefix}
  ${resolverSource}
  globalThis.apostles = apostles;
  globalThis.figures = figures;
  globalThis.questions = questions;
  globalThis.resolveFigureForAnswer = resolveFigureForAnswer;`,
  context
);

const cases = [
  ["Nathanael", "Bartholomew"],
  ["Simon", "Simon the Zealot"],
  ["Simon Peter", "Peter"],
  ["Peter and Andrew", "Peter"],
  ["James and John", "James"],
  ["Judas son of James", "Thaddaeus"],
  ["Saul of Tarsus", "Paul"],
  ["Joseph called Barsabbas", "Joseph called Barsabbas"],
  ["Barnabas", "Barnabas"],
  ["Silas", "Silas"],
  ["Timothy", "Timothy"],
  ["Stephen", "Stephen"],
  ["Luke", "Luke"],
  ["Mark", "Mark"],
  ["Ananias", "Ananias"],
];

const failures = [];

for (const [answer, expected] of cases) {
  const figure = context.resolveFigureForAnswer(answer);
  if (!figure || figure.name !== expected) {
    failures.push(`${answer} resolved to ${figure?.name ?? "none"}, expected ${expected}`);
  }
}

for (const answer of ["Acts", "About 3,000", "Twelve", "One who is sent"]) {
  const figure = context.resolveFigureForAnswer(answer);
  if (figure) {
    failures.push(`${answer} resolved to ${figure.name}, expected no figure card`);
  }
}

const josephFigure = context.resolveFigureForAnswer("Joseph called Barsabbas");
if (josephFigure?.name !== "Joseph called Barsabbas") {
  failures.push("Joseph question would not render a Joseph called Barsabbas card");
}

if (failures.length) {
  console.error("Apostle card mapping validation failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("Apostle card mapping validation passed.");
