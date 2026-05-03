import type { PeasantCategory } from "@/types/peasant";

const entries: readonly { category: PeasantCategory; terms: readonly string[] }[] =
  [
    {
      category: "food_technology",
      terms: [
        "air fryer",
        "airfryer",
        "microwave",
        "fridge",
        "refrigerator",
        "espresso",
        "dishwasher",
        "sous vide",
        "instant pot",
        "blender",
        "toaster",
        "juicer",
        "slow cooker",
        "food processor",
      ],
    },
    {
      category: "communication",
      terms: [
        "tiktok",
        "wifi",
        "wi-fi",
        "email",
        "e-mail",
        "texting",
        "sms",
        "zoom",
        "facetime",
        "phone",
        "smartphone",
        "modem",
        "router",
        "bluetooth",
        "instagram",
        "snapchat",
        "discord",
        "slack",
        "podcast mic",
      ],
    },
    {
      category: "finance",
      terms: [
        "bitcoin",
        "ethereum",
        "crypto",
        "cryptocurrency",
        "nft",
        "credit card",
        "mortgage",
        "deductible",
        "insurance",
        "stock",
        "stocks",
        "401k",
        "paypal",
        "venmo",
        "loan",
        "central bank",
        "forex",
      ],
    },
    {
      category: "work_corporate",
      terms: [
        "powerpoint",
        "linkedin",
        "slack",
        "hr department",
        "human resources",
        "performance review",
        "calendar invite",
        "standup",
        "okrs",
        "spreadsheet hell",
      ],
    },
    {
      category: "transport",
      terms: [
        "airport security",
        "tsa",
        "uber eats",
        "uber",
        "lyft",
        "airplane",
        "plane ticket",
        "subway",
        "metro",
        "electric scooter",
        "traffic light",
      ],
    },
    {
      category: "household_technology",
      terms: [
        "vacuum",
        "roomba",
        "washing machine",
        "dryer",
        "thermostat",
        "smart home",
        "alexa",
        "siri",
      ],
    },
    {
      category: "entertainment",
      terms: [
        "netflix",
        "reality tv",
        "tiktok dances",
        "video game",
        "streamer",
        "influencer",
        "meme culture",
      ],
    },
    {
      category: "abstract_modern",
      terms: [
        "algorithm",
        "cloud storage",
        "terms and conditions",
        "subscription plan",
        "branding guidelines",
        "seo",
      ],
    },
  ];

export function detectCategory(lower: string): PeasantCategory {
  for (const { category, terms } of entries) {
    for (const t of terms) {
      const needle = t.toLowerCase();
      if (needle.length > 0 && lower.includes(needle)) {
        return category;
      }
    }
  }
  return "general";
}
