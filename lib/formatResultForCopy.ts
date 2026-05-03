import type { PeasantResult } from "@/types/peasant";

export function formatResultForCopy(result: PeasantResult): string {
  const lines = [
    `WouldAPeasant.com — hypothetical medieval confusion report`,
    ``,
    `Input: ${result.input}`,
    ``,
    `Understanding score: ${result.understandingScore}/10`,
    `Likely reaction: ${result.likelyReaction}`,
    `Peasant explanation: ${result.peasantExplanation}`,
    `Witchcraft suspicion: ${result.witchcraftSuspicion}`,
    `Would they survive using it?: ${result.survivalChance}`,
    `Medieval name: ${result.medievalName}`,
    `Final verdict: ${result.finalVerdict}`,
    ``,
    `Entertainment only. Not historical advice.`,
  ];
  return lines.join("\n");
}
