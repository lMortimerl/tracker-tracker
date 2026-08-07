// src/data/trackers/_template.ts
//
// Copy this file to add a new tracker to the registry.
//
// 1. Duplicate this file and rename it to your tracker's slug (e.g. mytracker.ts)
// 2. Fill in all fields below — every field must be present (use "" / [] / false
//    rather than omitting). See inline comments for guidance.
// 3. Export from src/data/trackers/index.ts (add to the barrel + ALL_TRACKERS array)
// 4. Run `pnpm test` to validate your entry
//
// Set draft: true while the entry is incomplete. Draft trackers skip strict
// validation in CI, so you can submit a PR with partial data.
//
// Allowed content categories:
//   Movies, TV, Music, Games, Apps, Sports, Books, Audiobooks, Comics,
//   Manga, Anime, XXX, Documentaries, Education, Tutorials, Fanres,
//
// Validator checks:
//   - slug: lowercase letters and hyphens only
//   - platform: "unit3d" | "gazelle" | "ggn" | "nebulance" | "mam" | "avistaz" | "custom"
//   - apiPath must match platform default:
//       unit3d   → "/api/user"
//       gazelle  → "/ajax.php"
//       ggn      → "/api.php"
//       avistaz  → "/profile"
//   - url: https only
//   - contentCategories: values must come from the allowed list above
//   - language: required
//   - rules: required (minimumRatio, seedTimeHours, loginIntervalDays as numbers)

import type { TrackerRegistryEntry } from "@/data/tracker-registry"

export const infinityhd: TrackerRegistryEntry = {
  // ── Identity ────────────────────────────────────────────────────────
  slug: "infinityhd", // lowercase, hyphens only (e.g. "my-tracker")
  name: "InfinityHD", // display name
  abbreviation: "IHD", // short code (e.g. "ATH", "RED") — "" if none
  url: "https://infinityhd.net", // base URL (https only)
  description:
    "InfinityHD is a community-built Movie/TV/FANRES database. Every piece of data has been added by our amazing members. InfinityHDs strong focus is on HD content, a proactive userbase, an awesome/secure codebase and a helpful and friendly staff team.", // 1-2 sentence overview

  // ── Platform & API ──────────────────────────────────────────────────
  platform: "unit3d", // "unit3d" | "gazelle" | "ggn" | "nebulance" | "mam" | "avistaz" | "custom"
  // Platform-specific fields (uncomment for your platform):
  //   gazelleAuthStyle: "token",   // gazelle only — "token" | "raw"
  //   gazelleEnrich: true,         // gazelle only — enables enrichment call
  //   unit3dAuthStyle: "bearer",   // unit3d only — "bearer" | "query"
  apiPath: "/api/user", // unit3d: "/api/user" | gazelle: "/ajax.php" | ggn: "/api.php"

  // ── Content ─────────────────────────────────────────────────────────
  specialty: "", // what the tracker is known for (e.g. "HD Movies", "Anime")
  contentCategories: ["Movies", "TV", "Music", "Anime"], // see allowed list in header
  language: "English",

  // ── Visual ──────────────────────────────────────────────────────────
  color: "#000000", // hex accent color for the tracker's detail page
  logo: "", // "/tracker-logos/mytracker_logo.svg" — file must exist in public/ — "" if none

  // ── External Links ──────────────────────────────────────────────────
  trackerHubSlug: "", // slug on trackerhub.xyz, if listed — "" if none
  statusPageUrl: "", // external status page URL — "" if none

  // ── Community ───────────────────────────────────────────────────────
  userClasses: [
    {
      name: "User",
    },
    {
      name: "Adept",
      requirements: "1 week, 100 GiB upload, ratio => 0.50, 3 days avg seedtime",
    },
    {
      name: "Spellbinder",
      requirements: "1 week, 250 GiB upload, 50 GiB seedsize, ratio => 1.00, 5 days avg seedtime",
    },
    {
      name: "Conjurer",
      requirements: "2 weeks, 750 GiB upload, 150 GiB seedsize, ratio => 1.10, 1 week avg seedtime",
    },
    {
      name: "Sorcerer",
      requirements: "1 month, 1 TiB upload, 250 GiB seedsize, ratio => 1.25, 2 weeks avg seedtime.",
    },
    {
      name: "Ascendant",
      requirements: "2 months, 2 TiB upload, 500 GiB seedsize, ratio => 1.50, 3 weeks avg seedtime",
    },
    {
      name: "Channeler",
      requirements:
        "3 months, 3 TiB upload, 1 TiB seedsize, ratio => 2.50, 1 month avg seedtime, 25 uploads",
    },
    {
      name: "Lorekeeper",
      requirements:
        "6 months, 5 TiB upload, 1 TiB seedsize, ratio => 3.00, 1 month 2 week avg seedtime, 50 uploads.",
    },
  ], // [{ name: "Power User", requirements: "Upload ≥ 100 GiB" }]
  releaseGroups: [], // [{ name: "GrpName", description: "Encodes" }] or ["GrpName"]
  bannedGroups: [
    "1000",
    "24xHD",
    "41RGB",
    "4K4U",
    "AG",
    "AOC",
    "AROMA",
    "aXXo",
    "AZAZE",
    "BARC0DE",
    "BAUCKLEY",
    "BdC",
    "beAst",
    "BONE",
    "BRiNK",
    "BRrip",
    "BTM",
    "C1NEM4",
    "C4K",
    "CDDHD",
    "CHAOS",
    "CHD",
    "CHX",
    "CiNE",
    "COLLECTiVE",
    "CREATiVE24",
    "CrEwSaDe",
    "CTFOH",
    "d3g",
    "DDR",
    "DepraveD",
    "DNL",
    "DRX",
    "EDITH",
    "EPiC",
    "EuReKA",
    "EVO",
    "FaNGDiNG0",
    "Feranki1980",
    "FGT",
    "FiSTER",
    "FMD",
    "FRDS",
    "FZHD",
    "GalaxyRG",
    "GalaxyTV",
    "GHD",
    "GHOSTS",
    "GPTHD",
    "GRACE",
    "HDHUB4U",
    "HDS",
    "HDT",
    "HDTime",
    "HDWinG",
    "HiQVE",
    "iHYTECH",
    "in",
    "iNTENSO",
    "iPlanet",
    "ION10",
    "iVy",
    "jennaortegaUHD",
    "JFF",
    "KC",
    "KiNGDOM",
    "KIRA",
    "L0SERNIGHT",
    "LAMA",
    "Leffe",
    "Liber8",
    "LiGaS",
    "LT",
    "LUCY",
    "MarkII",
    "MeGusta",
    "Mesc",
    "mHD",
    "MTeam",
    "mSD",
    "MT",
    "MySiLU",
    "NaNi",
    "NhaNc3",
    "nhanc3",
    "nHD",
    "nikt0",
    "nSD",
    "OFT",
    "Paheph",
    "PATOMiEL",
    "POKE",
    "PRODJi",
    "PSA",
    "PTNK",
    "RARBG",
    "RDN",
    "Rifftrax",
    "RU4HD",
    "SANTi",
    "SasukeducK",
    "Scene",
    "SHD",
    "ShieldBearer",
    "SM737",
    "STUTTERSHIT",
    "SUNSCREEN",
    "TBS",
    "TEKNO3D",
    "TG",
    "TGx",
    "Tigole",
    "TIKO",
    "TORRENTGALAXY",
    "UNiON",
    "VIDEOHOLE",
    "VISIONPLUSHDR-X",
    "VXT",
    "WAF",
    "WiKi",
    "WKS",
    "worldmkv",
    "x0r",
    "XLF",
    "YIFY",
    "YTSMX",
    "Zero00",
    "Zeus",
  ], // ["GroupName"] — groups explicitly banned by the tracker
  notableMembers: [], // ["handle"] — notable community figures

  // ── Rules ───────────────────────────────────────────────────────────
  rules: {
    minimumRatio: 0.4, // 0 = no minimum
    seedTimeHours: 120, // 0 = no minimum
    loginIntervalDays: 90, // 0 = no login interval policy
    // fulfillmentPeriodHours: 72,      // optional — hours to complete H&R seeding
    hnrBanLimit: 3, // optional — number of H&Rs before ban
    // fullRulesMarkdown: [],             // optional — detailed rules as markdown string[]
  },

  // ── Status ──────────────────────────────────────────────────────────
  warning: false, // true if the tracker has a known issue or is at risk
  warningNote: "", // short description of the warning — "" if none

  // ── Flags ───────────────────────────────────────────────────────────
  draft: true, // remove (or set false) once all required fields are filled in
  supportsTransitPapers: false, // true if the tracker supports transit papers export
  profileUrlPattern: "", // e.g. "/user.php?id={id}" — required when supportsTransitPapers: true

  // ── Stats (omit this block entirely if no real data is available) ───
  // stats: {
  //   userCount: undefined,
  //   activeUsers: undefined,
  //   torrentCount: undefined,
  //   seedSize: undefined,    // e.g. "500 TiB"
  //   statsUpdatedAt: undefined, // ISO 8601 date string
  // },
}
