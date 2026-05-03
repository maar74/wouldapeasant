import { describe, expect, it } from "vitest";
import { detectCategory } from "@/lib/categories";
import { formatResultForCopy } from "@/lib/formatResultForCopy";
import { consultPeasant } from "@/lib/peasantGenerator";

describe("consultPeasant", () => {
  it("matches categories for anchored samples", () => {
    expect(detectCategory("bitcoin stuff")).toBe("finance");
    expect(detectCategory("wifi antenna")).toBe("communication");
    expect(detectCategory("random unknown phrase")).toBe("general");
  });

  it("returns empty status for trimmed blank input", () => {
    expect(consultPeasant("   ").status).toBe("empty");
  });

  it("refuses script injection-ish input via safety", () => {
    const outcome = consultPeasant("<script>alert(1)</script>");
    expect(outcome.status).toBe("refused");
    if (outcome.status === "refused") {
      expect(outcome.message).toContain("scribe");
    }
  });

  it("returns stable results for identical normalized input", () => {
    const a = consultPeasant("Air fryer");
    const b = consultPeasant("air fryer");
    expect(a.status).toBe("ok");
    expect(b.status).toBe("ok");
    if (a.status === "ok" && b.status === "ok") {
      expect(JSON.stringify(a.result)).toEqual(JSON.stringify(b.result));
      expect(a.result.category).toBe("food_technology");
      expect(a.result.understandingScore).toBeGreaterThanOrEqual(0);
      expect(a.result.understandingScore).toBeLessThanOrEqual(10);
    }
  });
});

describe("formatResultForCopy", () => {
  it("formats a compact block with labels", () => {
    const result = {
      input: "Air fryer",
      category: "food_technology" as const,
      understandingScore: 2,
      likelyReaction: "Hungry curiosity" as const,
      peasantExplanation: "It's hot.",
      witchcraftSuspicion: "Moderate" as const,
      survivalChance: "Unclear" as const,
      medievalName: "The Devil's Potato Chest",
      finalVerdict: "Still hungry afterward.",
    };
    const text = formatResultForCopy(result);
    expect(text).toContain("Understanding score: 2/10");
    expect(text).toContain("Witchcraft suspicion: Moderate");
    expect(text).toContain("Input: Air fryer");
  });
});
