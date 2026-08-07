// src/data/trackers/yuscene.ts

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

export const yuscene: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "yuscene",
  name: "YU-Scene",
  abbreviation: "YUS",
  url: "https://yu-scene.net",
  description: "TODO",

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "unit3d",
  apiPath: "/api/user",

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "",
  contentCategories: ["Movies", "TV", "Games", "Music", "Apps", "Sports", "Books", "Audiobooks"],
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "",
  logo: "",

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "",
  statusPageUrl: "",

  // ── Community ───────────────────────────────────────────────────────
  userClasses: [
    { name: "Leech", requirements: "Ratio ≥ 0.00, 0 download slots" },
    { name: "User", requirements: "Ratio ≥ 0.70. 20 download slots" },
    { name: "PowerUser", requirements: "Upload ≥ 1 TiB, ratio ≥ 0.70, age ≥ 1 month" },
    { name: "SuperUser", requirements: "Upload ≥ 5 TiB, ratio ≥ 0.70, age ≥ 2 months" },
    { name: "ExtremeUser", requirements: "Upload ≥ 20 TiB, ratio ≥ 0.70, age ≥ 3 months" },
    { name: "InsaneUser", requirements: "Upload ≥ 50 TiB, ratio ≥ 0.70, age ≥ 6 months" },
    {
      name: "Veteran",
      requirements: "Upload ≥ 100 TiB, ratio ≥ 0.70, age ≥ 1 year. Freeleech",
    },
    {
      name: "Seeder",
      requirements: "Ratio ≥ 0.70, age ≥ 1 month, seed size ≥ 4 TiB. Freeleech",
    },
    {
      name: "Curator",
      requirements: "Ratio ≥ 0.70, age ≥ 2 months, avg seedtime ≥ 1 month, seed size ≥ 10 TiB. Freeleech",
    },
    {
      name: "Archivist",
      requirements:
        "Ratio ≥ 2.00, age ≥ 6 months, avg seedtime ≥ 3 months, seed size ≥ 20 TiB. Freeleech, double upload",
    },
    {
      name: "Titan",
      requirements:
        "Ratio ≥ 5.00, age ≥ 12 months, avg seedtime ≥ 6 months, seed size ≥ 40 TiB. Freeleech, double upload",
    },
  ],
  releaseGroups: [],
  bannedGroups: [
    "ADDICTION",
    "BANDOLEROS",
    "BigEasy",
    "CINEMAXIS",
    "CREATiVE24",
    "DUMMESCHWEDEN",
    "d3g",
    "D3US/B3LLUM",
    "FGT",
    "GRANiTEN",
    "KiNGDOM",
    "Lama",
    "Lootera",
    "MeGusta",
    "MezRips",
    "mHD",
    "mRS",
    "msd",
    "NeXus",
    "NhaNc3",
    "nHD",
    "NorTekst",
    "NORViNE",
    "PANDEMONiUM",
    "PiTBULL",
    "RAPiDCOWS",
    "RARBG",
    "Radarr",
    "RCDiVX",
    "RDN",
    "ROCKETRACCOON",
    "SANTi",
    "SHOWTiME",
    "SOOSi",
    "SUXWIC",
    "TWA",
    "TOXVIO",
    "VXT",
    "Will1869",
    "x0r",
    "XS",
    "YIFY",
    "YOLAND",
    "YTS",
    "ZKBL",
    "ZmN",
    "ZMNT",
  ],
  notableMembers: [],

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    minimumRatio: 0.7,
    seedTimeHours: 120,
    loginIntervalDays: 0,
    fullRulesMarkdown: [
      "## Seeding / Hit & Run",
      "",
      "- Falling below a 0.70 ratio disables downloads",
      "- All torrents require a minimum of 5 days (120 hours) seedtime, regardless of ratio",
      "- Seedtime starts only after 100% completion — avoid partial downloads",
      "- A 15% download buffer exists before HnR tracking begins",
      "- Freeleech torrents still require seeding",
      "- Disconnected > 3 days without meeting seedtime → pre-warning PM",
      "- Disconnected > 5 days without meeting seedtime → HnR warning",
      "",
      "## Banned Groups",
      "",
      "- MeGusta — avoid anything linked to the IPT network",
      "- Radarr — only allowed if above 4 GB and minimum 4000 kb/s bitrate",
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
