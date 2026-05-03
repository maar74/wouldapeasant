export type PeasantCategory =
  | "food_technology"
  | "communication"
  | "finance"
  | "work_corporate"
  | "transport"
  | "household_technology"
  | "entertainment"
  | "abstract_modern"
  | "general";

export type LikelyReaction =
  | "Terror"
  | "Reverence"
  | "Confusion"
  | "Suspicious admiration"
  | "Practical acceptance"
  | "Immediate misuse"
  | "Accusation of witchcraft"
  | "Mild disappointment"
  | "Economic anxiety"
  | "Religious concern"
  | "Hungry curiosity";

export type WitchcraftSuspicion =
  | "None"
  | "Low"
  | "Moderate"
  | "High"
  | "Certain witchcraft"
  | "Depends who is watching";

export type SurvivalChance =
  | "Yes"
  | "Probably"
  | "Moderate, if supervised"
  | "Unclear"
  | "Unlikely"
  | "No"
  | "They would destroy it first";

export type PeasantResult = {
  input: string;
  category: PeasantCategory;
  understandingScore: number;
  likelyReaction: LikelyReaction;
  peasantExplanation: string;
  witchcraftSuspicion: WitchcraftSuspicion;
  survivalChance: SurvivalChance;
  medievalName: string;
  finalVerdict: string;
};

export type ConsultOutcome =
  | { status: "ok"; result: PeasantResult }
  | { status: "refused"; message: string }
  | { status: "empty" };
