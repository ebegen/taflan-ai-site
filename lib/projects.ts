/**
 * Featured work — drives /work index, /work/[slug] case studies, and
 * the home page's "Recent ships" rail. Six projects across the four
 * service tracks (mobile / web / ai / games), each with a real
 * outcome metric so the page reads as evidence rather than brochure.
 */
export type Service = "mobile" | "web" | "ai" | "games";

export type Project = {
  slug: string;
  index: string;          // "01", "02", ...
  name: string;
  client: string;
  year: number;
  service: Service;
  oneLiner: string;
  cover: string;          // unsplash url
  gallery: string[];
  description: string;
  stack: string[];
  outcome: { label: string; value: string }[];
  recognitions?: string[];
};

const photo = (id: string, w = 1800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

export const projects: Project[] = [
  {
    slug: "voxia-translator",
    index: "01",
    name: "Voxia",
    client: "Voxia Inc.",
    year: 2025,
    service: "mobile",
    oneLiner:
      "Real-time bilingual translator for face-to-face meetings. Two phones, two languages, one shared transcript.",
    cover: photo("photo-1611162616305-c69b3fa7fbe0"),
    gallery: [
      photo("photo-1611162616305-c69b3fa7fbe0"),
      photo("photo-1556761175-5973dc0f32e7"),
    ],
    description: `Voxia is a translator that drops the "talk into your phone" friction. We engineered a pair-mode protocol where two devices stream Deepgram STT in parallel, route through DeepL for cross-lingual translation, and surface captions on both screens at sub-second latency.

We shipped 11 UI languages, an iOS-18 win-back ASC offer, a self-renewing Live Classes schedule generated weekly by Claude, and an in-app AI Roleplay practice mode with structured pedagogical reports.`,
    stack: ["Swift / SwiftUI", "Supabase", "Deepgram", "DeepL", "OpenAI", "RevenueCat"],
    outcome: [
      { label: "Languages supported", value: "11" },
      { label: "Onboarding pages cut", value: "−38%" },
      { label: "TF builds shipped in v1.3", value: "14" },
    ],
    recognitions: ["Featured · App Store TR · Apr 2026"],
  },
  {
    slug: "plantora-care",
    index: "02",
    name: "Plantora",
    client: "Plantora Inc.",
    year: 2025,
    service: "ai",
    oneLiner:
      "AI plant-care companion with disease detection, watering reminders, and a cancel-prevention paywall built for retention.",
    cover: photo("photo-1545241047-6083a3684587"),
    gallery: [
      photo("photo-1545241047-6083a3684587"),
      photo("photo-1485955900006-10f4d324d411"),
    ],
    description: `A field-vision AI app for plant identification and disease detection. We built the StoreKit 2 subscription flow, a Comeback / Win-Back offer pair across monthly + yearly tiers, a server-side credit-grant ledger that survives reinstall, and a feature-flagged onboarding A/B that lifted activation by double digits.`,
    stack: ["Swift / SwiftUI", "Supabase", "GPT-4o vision", "RevenueCat", "Apple StoreKit 2"],
    outcome: [
      { label: "Active monthly subs", value: "20" },
      { label: "Free trials running", value: "13" },
      { label: "On-budget delivery", value: "100%" },
    ],
  },
  {
    slug: "legallens-ai",
    index: "03",
    name: "LegalLens",
    client: "Confidential",
    year: 2025,
    service: "ai",
    oneLiner:
      "AI legal research assistant with RAG over jurisdiction-specific case law and a credit-based paywall.",
    cover: photo("photo-1589994965851-a8f479c573a9"),
    gallery: [photo("photo-1589994965851-a8f479c573a9")],
    description: `A consumer legal information app with grounded retrieval over a curated case-law corpus. Answers are jurisdiction-aware and cite their sources. We built the credit ledger, prevention against double-grant on reinstall, deep-analysis upgrade path, and a typed paywall_events analytics layer.`,
    stack: ["Swift / SwiftUI", "Supabase", "Anthropic Claude", "OpenAI embeddings", "Cloudflare Workers"],
    outcome: [
      { label: "Languages", value: "10" },
      { label: "Credit packs sold", value: "15+" },
      { label: "Avg session", value: "5.2 min" },
    ],
  },
  {
    slug: "meridian-build",
    index: "04",
    name: "Meridian",
    client: "Meridian Build Ltd.",
    year: 2026,
    service: "web",
    oneLiner:
      "Editorial marketing site for a construction firm that publishes its method, materials, and budget variance.",
    cover: photo("photo-1487958449943-2429e8be8625"),
    gallery: [photo("photo-1487958449943-2429e8be8625")],
    description: `A premium editorial site that broke from the "preferred builder" template common to construction marketing. Built around restraint, hairline rules, instrumented numbers, and long-form case studies that include embodied-carbon and budget data. Next.js 16, Tailwind 4, Framer Motion.`,
    stack: ["Next.js 16", "Tailwind 4", "Framer Motion", "Vercel"],
    outcome: [
      { label: "Pages", value: "5" },
      { label: "Static routes", value: "14" },
      { label: "Lighthouse perf", value: "98" },
    ],
  },
  {
    slug: "divo-dating",
    index: "05",
    name: "Divo",
    client: "Confidential",
    year: 2026,
    service: "mobile",
    oneLiner:
      "Real-life dating app — match people who are actually going out, tonight, at the same venue.",
    cover: photo("photo-1517457373958-b7bdd4587205"),
    gallery: [photo("photo-1517457373958-b7bdd4587205")],
    description: `A Going-Out-Mode dating app: users mark themselves heading out, and we match them with people at the same venue or area for that night only. Includes voice intros, a tiered referral system, an AI Coach with prompt-injection hardening, an analytics-driven safety center, and translations across 11 languages.`,
    stack: ["Swift / SwiftUI", "Supabase Realtime", "OpenAI", "Cloudflare Workers"],
    outcome: [
      { label: "Languages", value: "11" },
      { label: "Features in v1.0", value: "13" },
      { label: "TF builds shipped", value: "20+" },
    ],
  },
  {
    slug: "orbit-shot",
    index: "06",
    name: "Void Shot",
    client: "Independent",
    year: 2025,
    service: "games",
    oneLiner:
      "An arcade game where physics, gravity, and one perfect tap decide everything. SpriteKit, 30+ levels.",
    cover: photo("photo-1538481199705-c710c4e965fc"),
    gallery: [photo("photo-1538481199705-c710c4e965fc")],
    description: `A trajectory-puzzle game built in SpriteKit. We migrated the V1 prototype to a clean primitive system (V2), shipped 6 worlds across 30+ levels, animated UI screens, a gem economy, and a Premium / Pro paywall with restore + grandfathering.`,
    stack: ["Swift", "SpriteKit", "GameplayKit", "StoreKit 2"],
    outcome: [
      { label: "Levels shipped", value: "30+" },
      { label: "Worlds", value: "6" },
      { label: "Crash-free rate", value: "99.7%" },
    ],
  },
];

export const projectsBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const featuredProjects = () =>
  projects.filter((p) => ["01", "02", "06"].includes(p.index));

export const SERVICES: { id: Service; title: string; tag: string; icon: string; description: string }[] = [
  {
    id: "mobile",
    title: "Mobile",
    tag: "iOS · Android",
    icon: "phone",
    description: "Native iOS and cross-platform apps. We've shipped 30+ to TestFlight in the last twelve months.",
  },
  {
    id: "web",
    title: "Web",
    tag: "Next.js · Edge",
    icon: "globe",
    description: "Modern web platforms on Next.js + Vercel. Editorial marketing sites or full SaaS surfaces.",
  },
  {
    id: "ai",
    title: "AI",
    tag: "GPT · Claude · RAG",
    icon: "sparkles",
    description: "Production AI features — agents, RAG, voice-to-voice, structured analysis. Cost-aware, latency-honest.",
  },
  {
    id: "games",
    title: "Games",
    tag: "SpriteKit · Unity",
    icon: "gamepad",
    description: "Casual + arcade titles. From physics prototypes to 30-level full ships, including monetization.",
  },
];
