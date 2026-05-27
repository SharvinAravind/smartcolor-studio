// imageDeduplicationPool.ts
// Session-persistent blocked pool for generated image URLs.
// Any URL that has already been generated is blocked from reuse.
// Duplicate detection uses the URL string directly (DALL-E 3 returns unique URLs per call,
// but the *content* can be near-identical when prompts are too similar).
// We additionally track a content-hash fingerprint based on prompt keywords
// to block semantically duplicate prompts before they hit the API.

const BLOCKED_URLS_KEY = "smartcolor_blocked_image_urls";
const USED_PROMPTS_KEY = "smartcolor_used_prompt_fingerprints";
const MAX_BLOCKED = 500; // keep last 500 blocked URLs across sessions
const MAX_FINGERPRINTS = 200;

// ─── Blocked URL Pool ─────────────────────────────────────────────────────────

function loadBlockedUrls(): Set<string> {
  try {
    const raw = localStorage.getItem(BLOCKED_URLS_KEY);
    if (raw) return new Set(JSON.parse(raw) as string[]);
  } catch {
    /* ignore */
  }
  return new Set();
}

function saveBlockedUrls(pool: Set<string>): void {
  try {
    const arr = Array.from(pool).slice(-MAX_BLOCKED);
    localStorage.setItem(BLOCKED_URLS_KEY, JSON.stringify(arr));
  } catch {
    /* ignore */
  }
}

// In-memory cache for the current tab session (fast lookup)
let _blockedUrlsCache: Set<string> | null = null;

function getBlockedUrls(): Set<string> {
  if (!_blockedUrlsCache) {
    _blockedUrlsCache = loadBlockedUrls();
  }
  return _blockedUrlsCache;
}

export function isUrlBlocked(url: string): boolean {
  if (!url) return false;
  return getBlockedUrls().has(url);
}

export function blockUrl(url: string): void {
  if (!url) return;
  const pool = getBlockedUrls();
  pool.add(url);
  saveBlockedUrls(pool);
}

export function getBlockedUrlCount(): number {
  return getBlockedUrls().size;
}

// ─── Prompt Fingerprint Pool ───────────────────────────────────────────────────
// A lightweight fingerprint of the semantic content of a prompt.
// Prevents near-duplicate prompts from being sent in the first place.

function loadFingerprints(): Set<string> {
  try {
    const raw = localStorage.getItem(USED_PROMPTS_KEY);
    if (raw) return new Set(JSON.parse(raw) as string[]);
  } catch {
    /* ignore */
  }
  return new Set();
}

function saveFingerprints(fps: Set<string>): void {
  try {
    const arr = Array.from(fps).slice(-MAX_FINGERPRINTS);
    localStorage.setItem(USED_PROMPTS_KEY, JSON.stringify(arr));
  } catch {
    /* ignore */
  }
}

let _fingerprintsCache: Set<string> | null = null;

function getFingerprints(): Set<string> {
  if (!_fingerprintsCache) {
    _fingerprintsCache = loadFingerprints();
  }
  return _fingerprintsCache;
}

/**
 * Build a compact fingerprint from the key semantic tokens of a prompt.
 * Normalises to lowercase, keeps subject + pose + environment tokens.
 */
export function buildPromptFingerprint(
  subject: string,
  pose: string,
  environment: string,
  composition: string,
): string {
  const normalise = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .trim()
      .split(" ")
      .slice(0, 4)
      .join("_");
  return `${normalise(subject)}|${normalise(pose)}|${normalise(environment)}|${normalise(composition)}`;
}

export function isFingerprintUsed(fingerprint: string): boolean {
  return getFingerprints().has(fingerprint);
}

export function recordFingerprint(fingerprint: string): void {
  const fps = getFingerprints();
  fps.add(fingerprint);
  saveFingerprints(fps);
}

// ─── Reset (for testing / new book) ───────────────────────────────────────────
// Called at the start of each new book generation to clear the
// within-book dedup set (but NOT the cross-session blocked URL pool).

// Within-book URL set — prevents duplicates within a single generation run
let _withinBookUrls: Set<string> = new Set();

export function resetWithinBookDedup(): void {
  _withinBookUrls = new Set();
}

export function isUrlUsedInBook(url: string): boolean {
  return _withinBookUrls.has(url);
}

export function recordUrlForBook(url: string): void {
  _withinBookUrls.add(url);
  blockUrl(url); // also block globally for future sessions
}
