// src/data/trackers/rockethd.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

export const rockethd: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "rockethd",
  name: "RocketHD",
  abbreviation: "",
  url: "https://rocket-hd.cc",
  description: "TODO",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "unit3d",
  apiPath: "/api/user",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "",
  contentCategories: ["Movies", "TV"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "",
  logo: "",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "",
  statusPageUrl: "",

  // ── Community ───────────────────────────────────────────────────────
  // Requirement thresholds not yet confirmed — only group names are known.
  userClasses: [
    { name: "Leech" },
    { name: "Lost Soul" },
    { name: "User" },
    { name: "Lunar Explorer" },
    { name: "Deep Space Scout" },
    { name: "Star Seeker" },
    { name: "Star Navigator" },
    { name: "Galactic Voyager" },
    { name: "Galactic Pioneer" },
    { name: "Supply Shuttle" },
    { name: "Data Capsule" },
    { name: "Nebula Vault" },
    { name: "Allied Officer" },
    { name: "Honored Traveler" },
    { name: "Payload Commander" },
    { name: "Payload Specialist" },
    { name: "Launch Technician" },
    { name: "Flight Assistant" },
    { name: "Flight Director" },
    { name: "Chief Engineer" },
    { name: "Systems Engineer" },
    { name: "Mission Commander" },
    { name: "Mission Control" },
  ],
  releaseGroups: [],
  bannedGroups: [
    "1XBET",
    "MEGA",
    "Whistler",
    "WOTT",
    "HELD",
    "FSX",
    "FuN",
    "w00t",
    "BB",
    "266ers",
    "JellyfinPlex",
    "2BA",
    "FritzBox",
    "FUNXDTV",
    "MTZ",
    "Taylor.D",
    "MagicX",
    "PaTroL",
    "GTF",
    "PiKACHU",
  ],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    minimumRatio: 1.0,
    seedTimeHours: 168,
    loginIntervalDays: 0,
    hnrBanLimit: 3,
    fullRulesMarkdown: [
      "## Seeding / Hit & Run",
      "",
      "- Ratio below 1.0 can result in a warning, and in extreme cases, exclusion",
      "- Required seed time is 7 days (168 hours), applying after 5% of the torrent has downloaded",
      "- Partial downloads are not permitted — seed time starts once the torrent reaches 100%",
      "- 3+ active HnR warnings may result in exclusion",
      "- Clients must be connectable (open port); non-connectable clients earn no bonus points",
      "- Only VPN providers offering port forwarding are allowed",
      "- Not connectable after 7 days → downgraded to Leech (download ban), or in severe cases, exclusion",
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
