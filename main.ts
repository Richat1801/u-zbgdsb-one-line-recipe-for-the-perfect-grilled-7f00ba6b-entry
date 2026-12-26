// One-Line Recipe for the Perfect Grilled Cheese Sandwich (make.fun entry).
// Node standard library only, deterministic, no network.
// A bank of original candidate lines is scored against the published judge
// criteria, in order: (1) a complete one-line grilled cheese recipe, not a
// slogan, title or list; (2) cookable exactly as written, nothing to guess;
// (3) concrete detail: which bread, which cheese or blend, butter or
// mayonnaise on the outside of the crust, how low and how long; (4) one
// memorable trick that changes the result, a real repeatable step; (5) one
// clean sentence, vague slogans count for less. The winner is written to
// /output/entry.txt (gate: UTF-8, 1-200 characters).

import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 200;

const CANDIDATES: string[] = [
  // Mayo crust, grated two-cheese blend, mustard powder, covered low cook.
  // Revised after first scoring run: "mayo" as a verb reads as slang to a
  // food editor, so it became "spread mayo on", paid for by dropping "then"
  // and "deep" to stay inside the gate.
  "Spread mayo on the outsides of thick sourdough, pile grated sharp cheddar and Gruyère with a pinch of mustard powder inside, cover on low 4 minutes a side until gold, rest 1 minute for the pull.",
  // Butter crust, American plus cheddar, lid-steam trick.
  "Butter the outsides of white bread, layer American cheese and grated sharp cheddar to the edges, cook covered on low 4 minutes a side until deep gold and molten, then rest 1 minute before cutting.",
  // Parmesan frico skirt trick, butter crust.
  "Butter the outsides of sourdough, fill with grated Gruyère and fontina, cook on low 4 minutes a side, sprinkling parmesan around the edges on the second side so it fries into a crisp frico skirt.",
  // Dijon smear inside, mayo crust, comté blend.
  "Spread mayo on the outsides of country bread and Dijon inside, pile grated comté and sharp cheddar, then cook covered on low 4 minutes a side until the crust is deep gold and the centre pulls.",
  // Brown-butter crust, brioche, press trick.
  "Brush brown butter on the outsides of thick brioche, fill with grated Gruyère and mozzarella, cook on low 3 minutes a side, pressing gently once, until amber outside and liquid in the middle.",
  // Cheese-to-the-edges plus cast iron, no cover.
  "Mayo the outsides of thick sourdough, pack grated sharp cheddar and Monterey Jack right to every edge, fry in cast iron on low 4 minutes a side until the escaped cheese crisps into lacy corners.",
  // Kimchi trick, butter crust, rye.
  "Butter the outsides of rye, layer sharp cheddar and squeezed-dry chopped kimchi inside, cook covered on low 4 minutes a side until deep gold, then rest 1 minute so the spicy cheese sets.",
  // Vague slogan control: should lose on every criterion.
  "Make the perfect grilled cheese with good bread, plenty of cheese, butter and patience, cooking it slowly until golden and gooey, just the way everyone loves it.",
];

interface Scored {
  line: string;
  score: number;
  reasons: string[];
}

function score(line: string): Scored {
  const reasons: string[] = [];
  let s = 0;
  const add = (points: number, why: string) => {
    s += points;
    reasons.push(`${points >= 0 ? "+" : ""}${points} ${why}`);
  };

  // Gate and form: one sentence, within the character limit.
  if (line.length > LIMIT) add(-1000, "over 200 characters");
  const sentences = (line.match(/[.!?](\s|$)/g) ?? []).length;
  if (sentences === 1) add(10, "exactly one sentence");
  else add(-40, "not one sentence");
  if (line.includes("\n")) add(-100, "multi-line");

  // Criterion 3: the four concrete details the brief names.
  if (/sourdough|white bread|country bread|brioche|rye/.test(line))
    add(12, "bread named");
  if (/thick/.test(line)) add(4, "bread thickness given");
  const cheeses = [
    "sharp cheddar", "Gruyère", "American cheese", "fontina", "comté",
    "mozzarella", "Monterey Jack", "parmesan",
  ].filter((c) => line.includes(c)).length;
  add(Math.min(cheeses, 3) * 7, `${cheeses} named cheese(s), a blend beats one`);
  if (/grated/.test(line)) add(6, "cheese grated, so it melts evenly");
  if (/(mayo|butter) the outsides|mayo on the outsides|brown butter on the outsides/i.test(line))
    add(14, "fat named and put on the outside of the crust");
  if (/on low/.test(line)) add(10, "low heat stated");
  else if (/slowly/.test(line)) add(2, "heat only vague");
  if (/\d minutes a side/.test(line)) add(12, "timing per side given");
  if (/gold|amber|lacy|crisp/.test(line)) add(5, "doneness cue, not just a clock");

  // Criterion 4: one memorable trick, a real repeatable step.
  const tricks: Array<[RegExp, number, string]> = [
    [/pinch of mustard powder/, 16, "trick: mustard powder wakes the cheese up"],
    [/frico skirt/, 15, "trick: parmesan frico skirt"],
    [/kimchi/, 13, "trick: squeezed-dry kimchi inside"],
    [/Dijon inside/, 11, "trick: Dijon smear inside"],
    [/brown butter/, 11, "trick: brown-butter crust"],
    [/right to every edge|to the edges/, 9, "trick: cheese packed to the edges"],
    [/cover(ed)? on low|cook covered/, 8, "trick: covered, so the centre melts before the crust burns"],
    [/rest 1 minute/, 6, "trick: one-minute rest so the pull sets"],
    [/pressing gently/, 5, "trick: one gentle press"],
  ];
  for (const [re, pts, why] of tricks) if (re.test(line)) add(pts, why);

  // Criterion 2: cookable in order, nothing left to guess.
  const order = ["outsides", "inside|fill|layer|pack|pile", "on low", "minute"].map(
    (p) => line.search(new RegExp(p, "i")),
  );
  if (order.every((v, i) => v >= 0 && (i === 0 || v > order[i - 1])))
    add(8, "steps in cooking order");

  // Criterion 5: clean sentence, no slogan padding.
  for (const vague of ["with good bread", "plenty of cheese", "patience", "just the way everyone loves it", "gooey"])
    if (line.includes(vague)) add(-8, `vague padding: "${vague}"`);
  if (line.length >= 170 && line.length <= LIMIT) add(4, "uses the line fully");
  if (line.length < 130) add(-6, "too thin to be cookable");

  return { line, score: s, reasons };
}

const ranked = CANDIDATES.map(score).sort(
  (a, b) => b.score - a.score || a.line.length - b.line.length,
);

for (const r of ranked) {
  console.log(`${r.score}\t${r.line.length}c\t${r.line}`);
  console.log(`\t${r.reasons.join("; ")}`);
}

const winner = ranked[0];
if (winner.line.length > LIMIT || winner.line.trim() === "") {
  throw new Error("winner fails the gate; refusing to write it");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.line + "\n", "utf8");
console.log(`\nwinner (${winner.line.length} chars): ${winner.line}`);
