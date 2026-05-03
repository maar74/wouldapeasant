import { detectCategory } from "@/lib/categories";
import {
  refusalCopy,
  displayPhrase,
  isSafeForConsult,
  normalizeInput,
  truncateForConsult,
} from "@/lib/safety";
import type {
  LikelyReaction,
  PeasantCategory,
  PeasantResult,
  SurvivalChance,
  WitchcraftSuspicion,
  ConsultOutcome,
} from "@/types/peasant";

type Rng = () => number;

function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
    hash >>>= 0;
  }
  return hash >>> 0;
}

function mulberry32(seed: number): Rng {
  return () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rng: Rng, items: readonly T[]): T {
  const idx = Math.floor(rng() * items.length) % items.length;
  return items[idx]!;
}

function scoreRange(cat: PeasantCategory): readonly [number, number] {
  switch (cat) {
    case "abstract_modern":
      return [0, 4];
    case "food_technology":
      return [1, 5];
    case "communication":
      return [1, 5];
    case "finance":
      return [2, 5];
    case "work_corporate":
      return [2, 6];
    case "transport":
      return [2, 6];
    case "household_technology":
      return [3, 6];
    case "entertainment":
      return [2, 7];
    default:
      return [2, 6];
  }
}

const REACTIONS: readonly LikelyReaction[] = [
  "Terror",
  "Reverence",
  "Confusion",
  "Suspicious admiration",
  "Practical acceptance",
  "Immediate misuse",
  "Accusation of witchcraft",
  "Mild disappointment",
  "Economic anxiety",
  "Religious concern",
  "Hungry curiosity",
] as const;

const WITCH: readonly WitchcraftSuspicion[] = [
  "None",
  "Low",
  "Moderate",
  "High",
  "Certain witchcraft",
  "Depends who is watching",
] as const;

const SURVIVAL: readonly SurvivalChance[] = [
  "Yes",
  "Probably",
  "Moderate, if supervised",
  "Unclear",
  "Unlikely",
  "No",
  "They would destroy it first",
] as const;

const ADJ_PRE: readonly string[] = [
  "Cursed",
  "Blesséd",
  "Suspicious",
  "Overly obedient",
  "Glass-hearted",
  "Paper-thin",
  "Thunder-quiet",
];

const OBJ_PRE: readonly string[] = [
  "Chest",
  "Reliquary",
  "Trough",
  "Banner",
  "Ledger",
  "Mill",
  "Horn",
  "Basket",
];

const MIDDLENAMES: Partial<Record<PeasantCategory, readonly string[][]>> = {
  food_technology: [["Devil's", "potato keeper"], ["The Bishop's", "snack kiln"]],
  communication: [["The invisible", "town crier"], ["The glowing", "palm-scroll"]],
  finance: [["The coin", "that is not coins"], ["A debt sprite's", "favor pouch"]],
  work_corporate: [["The solemn", "sermon slides"], ["The master's", "guilt plank"]],
  transport: [["The iron", "bird barrel"], ["The wheeled", "tavern summoner"]],
  household_technology: [["The house", "elf engine"], ["The obedient", "wind box"]],
  entertainment: [["The glowing", "morality play"], ["The endless", "minstrel trap"]],
  abstract_modern: [["The abbot's", "riddle purse"], ["A rule", "woven from fog"]],
  general: [["A stranger's", "burden charm"], ["The commons'", "bewitched widget"]],
};

function buildMedievalName(cat: PeasantCategory, rng: Rng): string {
  const pair = MIDDLENAMES[cat] ?? MIDDLENAMES.general!;
  const idx = Math.floor(rng() * pair.length);
  const [a, b] = pair[idx]!;
  const roll = rng();
  if (roll > 0.62) return `${pick(rng, ADJ_PRE)} ${pick(rng, OBJ_PRE)}`;
  return `${a} ${b}`.trim();
}

function interpolate(
  template: string,
  thing: string,
  title: string,
): string {
  return template.replaceAll("{thing}", thing).replaceAll("{title}", title);
}

function templatesFor(cat: PeasantCategory): readonly string[] {
  const common = [
    "They'd hear “{thing}” and assume it is gossip about a manor tax, possibly involving geese.",
    "They squint at {thing}: not bread, not sin, somehow both.",
    "Their best guess—{thing} is a shrine to inconvenience that occasionally feeds you.",
    "Honestly? {thing} sounds like chores with better marketing.",
    "They suspect {thing} is what happens when a tool forgets it is a tool.",
  ];
  const byCat: Record<PeasantCategory, readonly string[]> = {
    food_technology: [
      "They’d call {thing} a tiny hellmouth that makes food crisp without honest flame—useful, heretical, snackable.",
      "{thing} reads like a kettle that took vows and broke them for potatoes.",
      "They understand “hot” and “food,” not “guilty air.” {thing} is cursed hospitality.",
      ...common,
    ],
    communication: [
      "They decide {thing} is either angels passing notes or demons trading insults very quickly.",
      "{thing}? A town crier compressed into a thumb and trained to shout in silence.",
      "They nod. {thing} is clearly how you send rumors through the sky now—rude but efficient.",
      ...common,
    ],
    finance: [
      "{thing} is explained as invisible beans you can trade for other invisible beans, which is rude to actual beans.",
      "They suspect {thing} is a tally mark that learned pride and acquired debt.",
      "If {thing} is money, why is it moody?—is the real question they'd ask.",
      ...common,
    ],
    work_corporate: [
      "They interpret {thing} as a guild ritual performed on a glowing slate to determine who must apologize next.",
      "{thing} sounds like feudal paperwork with applause lights.",
      "They assume {thing} is how lords pretend work is holy while everyone starves politely.",
      ...common,
    ],
    transport: [
      "{thing} is clearly a wagon that misplaced its oxen and replaced them with screaming wind.",
      "They accept {thing} as travel, then ask who pays the river toll to the clouds.",
      "For them, {thing} is geography sped up with questionable consent.",
      ...common,
    ],
    household_technology: [
      "They squint at {thing}—a cottage spirit that insists on chores with opinions.",
      "{thing} is a broom that got promoted and became insufferable.",
      "They decide {thing} is fire that went to etiquette school.",
      ...common,
    ],
    entertainment: [
      "They declare {thing} a morality play where nobody learns—delightful.",
      "{thing}? A market stage that never closes and judges you for yawning.",
      "They assume {thing} is what minstrels do when the plague cancels gigs.",
      ...common,
    ],
    abstract_modern: [
      "{thing} is a contract written by a clever crow: long, glossy, nobody's read it.",
      "They map {thing} onto “the abbot's favorite headache—now scalable.”",
      "For them, {thing} is theology for tools: lots of incense, unclear outcomes.",
      ...common,
    ],
    general: common,
  };
  return byCat[cat];
}

function verdictsFor(cat: PeasantCategory): readonly string[] {
  const tail = [
    "They'd respect it briefly, then mispronounce it confidently for a century.",
    "They'd try to feed it barley. It wouldn't help.",
    "They'd ban it until someone offers cheese.",
    "They'd understand the vibe, not the volts.",
  ];
  const map: Record<PeasantCategory, readonly string[]> = {
    food_technology: [
      "They would fear it, then immediately ask if it can make turnips.",
      ...tail,
    ],
    communication: [
      "They would pray for it, then accuse it of gossip.",
      ...tail,
    ],
    finance: [
      "They would treat it like a clever sin and demand a receipt from God.",
      ...tail,
    ],
    work_corporate: [
      "They would join the meeting out of politeness, then vote to burn the deck.",
      ...tail,
    ],
    transport: [
      "They would cross themselves, then ask what the horse equivalent is.",
      ...tail,
    ],
    household_technology: [
      "They would adopt it, name it, and blame it for lost socks.",
      ...tail,
    ],
    entertainment: [
      "They would watch all night, claim they didn't, and recommend it.",
      ...tail,
    ],
    abstract_modern: [
      "They would nod like they understand, then invent a folktale that almost matches.",
      ...tail,
    ],
    general: tail,
  };
  return map[cat];
}

export function consultPeasant(raw: string): ConsultOutcome {
  let normalized = normalizeInput(raw);
  if (!normalized) {
    return { status: "empty" };
  }
  normalized = truncateForConsult(normalized);
  const lower = normalized.toLowerCase();
  if (!isSafeForConsult(lower)) {
    return { status: "refused", message: refusalCopy };
  }
  const display = displayPhrase(normalized);
  const category = detectCategory(lower);
  const seed = fnv1a32(`${lower}|${category}`);
  const rng = mulberry32(seed);

  const [lo, hi] = scoreRange(category);
  const understandingScore =
    lo + Math.floor(rng() * (hi - lo + 1));
  const likelyReaction = pick(rng, REACTIONS);
  const witchcraftSuspicion = pick(rng, WITCH);
  const survivalChance = pick(rng, SURVIVAL);
  const medievalTitle = buildMedievalName(category, rng);

  const expPick = interpolate(
    pick(rng, templatesFor(category)),
    display,
    medievalTitle,
  );
  const verdict = interpolate(
    pick(rng, verdictsFor(category)),
    display,
    medievalTitle,
  );

  const result: PeasantResult = {
    input: display,
    category,
    understandingScore,
    likelyReaction,
    peasantExplanation: expPick,
    witchcraftSuspicion,
    survivalChance,
    medievalName: medievalTitle,
    finalVerdict: verdict,
  };
  return { status: "ok", result };
}
