# WouldAPeasant.com — product plan

## 1. Product summary

**Would a Medieval Peasant Understand This?** is a one-page, client-side humor tool for [WouldAPeasant.com](https://WouldAPeasant.com). A visitor types a modern object, idea, app, or trend; the site returns a **deterministic**, **shareable** “result card” describing how an **imaginary** medieval peasant might misunderstand it—without claiming historical accuracy about real people.

Positioning: **funny, dry, slightly absurd internet toy**—not an academic history product.

## 2. Target user

Casual web users landing from social shares or search; mobile and desktop. Success = **fast load**, **instant laugh**, **easy copy/share** of a consistent result for the same input.

## 3. MVP scope

- **Stack:** Next.js (App Router), TypeScript, Tailwind CSS.
- **Home:** Hero (H1, subhead, disclaimer note), input + CTA, result card, example chips, FAQ, footer links.
- **Routes:** `/`, `/privacy`, `/disclaimer`.
- **SEO:** Title, meta description, Open Graph / Twitter placeholders, `sitemap.xml`, `robots.txt`.
- **Generation:** Fully **local deterministic** templating + keyword categories + seeded selection from input hash (**no LLM APIs**).
- **No** accounts, database, or personal data collection at MVP.

## 4. Non-goals

- External AI APIs, server inference, persisted user submissions.
- Authentication, billing, CMS, analytics (unless privacy copy is updated first).
- Historically authoritative claims.

## 5. User flow

1. Land on homepage → read headline + subhead.
2. Enter a phrase (placeholder suggests examples).
3. Tap **Consult the peasant** (or equivalent submit).
4. See **The peasant has spoken.** plus structured result fields.
5. **Copy result** and/or **Try another** or tap example chips.

## 6. Humor logic

- Normalize input → stable **string hash**.
- Detect **keyword category** (or fallback bucket).
- **Seeded RNG** from hash selects template fragments and enums so the **same normalized input reliably produces the same output**.
- Narration stays **clearly fictional** (“would probably,” humorous analogy); no factual certainty language about medieval lives.

## 7. Category system

Eight keyword-driven buckets + neutral fallback:

1. Food technology (e.g. air fryer, dishwasher, espresso machine)
2. Communication (Wi‑Fi, email, TikTok, phone)
3. Finance (Bitcoin, deductible, stocks)
4. Work / corporate (PowerPoint, HR, LinkedIn)
5. Transport (Uber, plane, airport security)
6. Household technology (thermostat, vacuum, light switch)
7. Entertainment (Netflix, reality TV, podcast)
8. Abstract modern concepts (algorithm, cloud, terms and conditions)

Unmatched terms use **general** templates—never fail silently.

## 8. Result structure

Per successful generation (display labels):

| Field | Description |
|--------|-------------|
| Input | Echo of user phrase (sanitized / length-limited) |
| Understanding score | 0–10 (bands: 0–2 wrong, 3–5 shallow, 6–8 analogy, 9–10 oddly clear) |
| Likely reaction | Fixed enum (Terror, Reverence, Confusion, …) |
| Peasant explanation | Short paragraph, template-driven |
| Witchcraft suspicion | Fixed enum |
| Survival chance | Fixed enum |
| Medieval name | Punchy nickname for the thing |
| Final verdict | One-liner punchline |

**Refusal path:** offensive / unsafe input → fixed line: *“The village scribe refuses to record this one.”*

## 9. UI layout

Mobile-first single column:

- Warm neutral background; **one serif / display** feel for headings, **readable sans** for body—not heavy parchment UI.
- Prominent checker; result card with clear hierarchy for screenshots (`aria-live` on reveal).
- **Try these** chips; section **Things to test on the village**.
- FAQ accordion-style or stacked details.
- Footer: entertainment disclaimer links + Privacy + Disclaimer.

## 10. Safety handling

- Strip control chars; cap reasonable length server-of-truth client-side only.
- Block patterns / terms indicating hate, harassment, sexual content, graphic violence (curated lists + heuristics).
- Compose output **only from safe template fragments**.
- Mild confusion from normal modern terms stays allowed; refusal is **rare but firm** where needed.

## 11. SEO plan

- **Title:** Would a Medieval Peasant Understand This?
- **Meta description:** One line describing the gag + “funny one-page internet tool.”
- `metadataBase` points at `https://WouldAPeasant.com` (placeholder image path until art exists).
- Public routes in sitemap; `robots.txt` allows crawling of public pages.

## 12. Testing plan

Automated (Vitest):

- Category classifier spot checks (`wifi` → communications, etc.).
- Deterministic output for identical input.
- Offensive refusal path.
- Copy-formatting helper.
- Optional shallow render smoke for key pages.

Manual: mobile layout, keyboard submit, copy button, Lighthouse sanity.

## 13. File structure

```
app/
  page.tsx
  layout.tsx
  globals.css
  privacy/page.tsx
  disclaimer/page.tsx
  sitemap.ts
  robots.ts
components/
  PeasantChecker.tsx
  ResultCard.tsx
  ExampleChips.tsx
  FAQ.tsx
  Footer.tsx
lib/
  peasantGenerator.ts
  categories.ts
  safety.ts
  formatResultForCopy.ts
types/
  peasant.ts
docs/
  product-plan.md
public/
```

## 14. Step-by-step build plan

1. Author this `docs/product-plan.md` (this file).
2. Scaffold Next.js + Tailwind; set global fonts and layout metadata.
3. Implement `types`, `safety`, `categories`, `peasantGenerator`, `formatResultForCopy`.
4. Build UI components; wire client-side consult flow.
5. Add Privacy and Disclaimer static pages.
6. Add `sitemap.ts` and `robots.ts`.
7. Add Vitest coverage for core logic + formatting.
8. Run `npm run lint` and `npm run build`; fix issues.
9. Initialize Git, push to GitHub; connect hosting only after explicit approval.
