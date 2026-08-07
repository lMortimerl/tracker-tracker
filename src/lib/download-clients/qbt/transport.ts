// src/lib/download-clients/qbt/transport.ts
//
// Available functions:
//   buildBaseUrl          - Construct base URL from host/port/ssl
//   login                 - Authenticate with qBittorrent Web API, returns session cookie {name, value}
//   getSession            - Return cached session cookie or perform a fresh login
//   invalidateSession     - Remove a cached SID (i.e after 403)
//   clearAllSessions      - Remove all cached SIDs (called on logout)
//   withSessionRetry      - Run an operation with automatic session retry on expiry
//   qbtFetch              - Shared fetch + error handler for authenticated qBT requests
//   parseCachedTorrents   - Parse cachedTorrents column (string or object)
//   getTorrents           - Fetch torrent info from qBittorrent (optionally filtered by tag)
//   getTransferInfo       - Fetch global transfer stats from qBittorrent
//   syncMaindata          - Fetch delta sync data from qBittorrent (maindata endpoint)

import { sanitizeHost } from "@/lib/data-transforms"
import { ADAPTER_FETCH_TIMEOUT_MS } from "@/lib/limits"
import { log } from "@/lib/logger"
import { clearAllStores, resetStore } from "../sync-store"
import type { SlimTorrent } from "../transforms"
import {
  isQbtMaindataResponse,
  isQbtTorrent,
  type QbtMaindataResponse,
  type QbtTorrent,
  type QbtTransferInfo,
} from "./types"

// Extract detail string from a fetch error.
function describeFetchError(err: unknown): string {
  const cause =
    err !== null && typeof err === "object" && "cause" in (err as object)
      ? (err as { cause: unknown }).cause
      : undefined
  if (cause instanceof Error) {
    const code = "code" in cause ? (cause as NodeJS.ErrnoException).code : undefined
    if (code) return code
    if (cause.message) return cause.message
  }

  if (err instanceof Error) {
    const code = "code" in err ? (err as NodeJS.ErrnoException).code : undefined
    if (code) return code
    if (err.message && err.message !== "fetch failed") return err.message
  }

  return "Unknown network error"
}

export function buildBaseUrl(host: string, port: number, ssl: boolean): string {
  // Strip any protocol the user may have included (i.e "http://myhost")
  const cleanHost = sanitizeHost(host)
  return `${ssl ? "https" : "http"}://${cleanHost}:${port}`
}

// ---------------------------------------------------------------------------
// Session cookie cache to avoid re-authenticating on every poll cycle.
//
// qBittorrent's WebUI cookie is named "SID" on WebUI < 5.2 and
// "QBT_SID_<port>" on WebUI >= 5.2 (see qbittorrent/qBittorrent#24190), so
// the actual cookie name has to be detected at login time and threaded
// through to every subsequent authenticated request.
// ---------------------------------------------------------------------------

interface SessionCookie {
  name: string
  value: string
}

const gSid = globalThis as typeof globalThis & {
  __qbtSidCache?: Map<string, SessionCookie>
}
if (!gSid.__qbtSidCache) gSid.__qbtSidCache = new Map()
const sidCache = gSid.__qbtSidCache

/** Get a cached session cookie or perform a fresh login. */
export async function getSession(
  host: string,
  port: number,
  ssl: boolean,
  username: string,
  password: string
): Promise<{ baseUrl: string; sid: string; cookieName: string }> {
  const baseUrl = buildBaseUrl(host, port, ssl)
  const cached = sidCache.get(baseUrl)
  if (cached) return { baseUrl, sid: cached.value, cookieName: cached.name }

  const cookie = await login(host, port, ssl, username, password)
  sidCache.set(baseUrl, cookie)
  return { baseUrl, sid: cookie.value, cookieName: cookie.name }
}

/** Invalidate a cached SID */
export function invalidateSession(baseUrl: string): void {
  sidCache.delete(baseUrl)
  resetStore(baseUrl)
}

/** Clear all cached SIDs and torrent stores (called on logout/scheduler stop). */
export function clearAllSessions(): void {
  sidCache.clear()
  clearAllStores()
}

/**
 * Run an operation that requires a qBT session, retrying once if the session
 * expires (i.e. the operation throws "Session expired").
 *
 * The caller supplies `op`, a function that receives the resolved baseUrl and
 * sid and returns a Promise. On expiry the SID is invalidated, a fresh session
 * is obtained, and op is called a second time. Any other error propagates
 * immediately.
 */
export async function withSessionRetry<T>(
  host: string,
  port: number,
  ssl: boolean,
  username: string,
  password: string,
  op: (baseUrl: string, sid: string, cookieName: string) => Promise<T>
): Promise<T> {
  const { baseUrl, sid, cookieName } = await getSession(host, port, ssl, username, password)
  try {
    return await op(baseUrl, sid, cookieName)
  } catch (err) {
    if (err instanceof Error && err.message === "Session expired") {
      invalidateSession(baseUrl)
      const fresh = await getSession(host, port, ssl, username, password)
      return await op(baseUrl, fresh.sid, fresh.cookieName)
    }
    throw err
  }
}

// qBittorrent WebUI < 5.2 names its session cookie "SID"; WebUI >= 5.2 names
// it "QBT_SID_<port>" (qbittorrent/qBittorrent#24190). Match either, keeping
// the actual name so it can be sent back on subsequent requests.
const SESSION_COOKIE_PATTERN = /(?:^|;\s*)(SID|QBT_SID_\d+)=([^;]+)/

export async function login(
  host: string,
  port: number,
  ssl: boolean,
  username: string,
  password: string
): Promise<SessionCookie> {
  const baseUrl = buildBaseUrl(host, port, ssl)
  const url = `${baseUrl}/api/v2/auth/login`
  const body = new URLSearchParams({ username, password }).toString()

  let response: Response
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(ADAPTER_FETCH_TIMEOUT_MS),
    })
  } catch (err) {
    const errName =
      err !== null && typeof err === "object" && "name" in (err as object)
        ? String((err as { name: unknown }).name)
        : ""
    if (errName === "TimeoutError" || errName === "AbortError") {
      throw new Error(`Request to ${host} timed out after ${ADAPTER_FETCH_TIMEOUT_MS / 1000}s`)
    }
    throw new Error(`Failed to connect to ${baseUrl}: ${describeFetchError(err)}`)
  }

  if (!response.ok) {
    throw new Error(`qBittorrent API error: ${response.status} ${response.statusText}`)
  }

  const text = await response.text()
  if (text !== "Ok.") {
    throw new Error("Authentication failed — check username and password")
  }

  const setCookie = response.headers.get("set-cookie") ?? ""
  const match = setCookie.match(SESSION_COOKIE_PATTERN)
  if (!match) {
    throw new Error("Authentication failed — session cookie not found in response")
  }

  return { name: match[1], value: match[2] }
}

async function qbtFetch(
  url: string,
  host: string,
  baseUrl: string,
  sid: string,
  cookieName = "SID"
): Promise<Response> {
  let response: Response
  try {
    response = await fetch(url, {
      headers: { Cookie: `${cookieName}=${sid}` },
      signal: AbortSignal.timeout(ADAPTER_FETCH_TIMEOUT_MS),
    })
  } catch (err) {
    const errName =
      err !== null && typeof err === "object" && "name" in (err as object)
        ? String((err as { name: unknown }).name)
        : ""
    if (errName === "TimeoutError" || errName === "AbortError") {
      throw new Error(`Request to ${host} timed out after ${ADAPTER_FETCH_TIMEOUT_MS / 1000}s`)
    }
    throw new Error(`Failed to connect to ${host}: ${describeFetchError(err)}`)
  }

  if (response.status === 403) {
    invalidateSession(baseUrl)
    throw new Error("Session expired")
  }

  if (!response.ok) {
    throw new Error(`qBittorrent API error: ${response.status} ${response.statusText}`)
  }

  return response
}

/**
 * Parses the cachedTorrents JSONB column
 */
export function parseCachedTorrents(raw: unknown): SlimTorrent[] {
  if (!raw) return []
  let arr: unknown[]
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw)
      if (!Array.isArray(parsed)) {
        log.warn({ type: typeof parsed }, "parseCachedTorrents: parsed JSON is not an array")
        return []
      }
      arr = parsed
    } catch (err) {
      log.warn({ err }, "parseCachedTorrents: JSON parse failed")
      return []
    }
  } else if (Array.isArray(raw)) {
    arr = raw
  } else {
    return []
  }
  if (arr.length === 0) return arr as SlimTorrent[]
  if (!isQbtTorrent(arr[0])) {
    log.warn({ sample: arr[0] }, "parseCachedTorrents: first element failed isQbtTorrent check")
    return []
  }
  return arr as SlimTorrent[]
}

export async function getTorrents(
  baseUrl: string,
  sid: string,
  tag?: string,
  filter?: string,
  cookieName = "SID"
): Promise<QbtTorrent[]> {
  const parts: string[] = []
  if (tag) parts.push(`tag=${encodeURIComponent(tag)}`)
  if (filter) parts.push(`filter=${encodeURIComponent(filter)}`)
  const qs = parts.join("&")
  const url = `${baseUrl}/api/v2/torrents/info${qs ? `?${qs}` : ""}`
  const host = new URL(baseUrl).hostname
  const response = await qbtFetch(url, host, baseUrl, sid, cookieName)
  return response.json() as Promise<QbtTorrent[]>
}

export async function getTransferInfo(
  baseUrl: string,
  sid: string,
  cookieName = "SID"
): Promise<QbtTransferInfo> {
  const url = `${baseUrl}/api/v2/transfer/info`
  const host = new URL(baseUrl).hostname
  const response = await qbtFetch(url, host, baseUrl, sid, cookieName)
  return response.json() as Promise<QbtTransferInfo>
}

export async function syncMaindata(
  baseUrl: string,
  sid: string,
  rid: number,
  cookieName = "SID"
): Promise<QbtMaindataResponse> {
  const url = `${baseUrl}/api/v2/sync/maindata?rid=${rid}`
  const host = new URL(baseUrl).hostname
  const response = await qbtFetch(url, host, baseUrl, sid, cookieName)
  const data: unknown = await response.json()
  if (!isQbtMaindataResponse(data)) {
    throw new Error("Invalid maindata response from qBittorrent")
  }
  return data
}
