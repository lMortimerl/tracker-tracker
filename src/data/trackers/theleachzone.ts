// src/data/trackers/theleachzone.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

export const theleachzone: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "theleachzone",
  name: "TheLeachZone",
  abbreviation: "TLZ",
  url: "https://tlzdigital.com",
  description: "TODO",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "unit3d",
  apiPath: "/api/user",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "",
  contentCategories: ["Movies", "TV", "Music", "Books", "Games", "Apps"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "",
  logo: "",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "",
  statusPageUrl: "",

  // ── Community ───────────────────────────────────────────────────────
  userClasses: [
    { name: "Leech", requirements: "Ratio < site minimum (0.50)" },
    { name: "User", requirements: "Upload ≥ starting group requirement, ratio ≥ 0.50" },
    { name: "PowerUser", requirements: "Upload > 150 GiB, account age > 30 days, ratio > 1.00" },
    { name: "SuperUser", requirements: "Upload > 750 GiB, account age > 120 days, ratio > 1.05" },
    { name: "MightyUser", requirements: "Upload > 3 TiB, account age > 240 days, ratio > 1.10" },
    { name: "MegaUser", requirements: "Upload > 9 TiB, account age > 360 days, ratio > 1.15" },
    { name: "SupremeUser", requirements: "Upload > 18 TiB, account age > 540 days, ratio > 1.20" },
  ],
  releaseGroups: [],
  bannedGroups: [],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    minimumRatio: 0.5,
    seedTimeHours: 96,
    loginIntervalDays: 0,
    fullRulesMarkdown: [
      "## Seeding",
      "",
      "- Seed for as long as possible, or a minimum of 4 days (96 hours), or until a ratio of 1:1 is reached",
    ],
  },

  // ── Status ──────────────────────────────────────────────────────────
  warning: false,
  warningNote: "",

  // ── Flags ───────────────────────────────────────────────────────────
  draft: true,
  supportsTransitPapers: false,
  profileUrlPattern: "",
}
