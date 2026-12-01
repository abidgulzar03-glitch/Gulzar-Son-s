import fs from "fs";
import crypto from "crypto";
import { parseInstagramUrl, toFeed } from "../shared/instagram.js";

const API = "https://graph.instagram.com";
const CACHE_MS = 30 * 60 * 1000;
const RETRY_MS = 5 * 60 * 1000;
const REFRESH_MS = 7 * 24 * 60 * 60 * 1000;
const LIMIT = 24;

export const DEFAULT_LINKS = JSON.parse(
  fs.readFileSync(new URL("../shared/instagram-links.json", import.meta.url), "utf8"),
);

async function getJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error?.message || `Instagram request failed (${res.status})`);
  return data;
}

export function createInstagramSync({ token, tokenFile }) {
  const source = token ? crypto.createHash("sha256").update(token).digest("hex") : "";
  let cache = { items: null, expires: 0 };
  let status = { enabled: Boolean(token), ok: false, error: "" };
  let pending = null;

  function readStored() {
    try {
      const stored = JSON.parse(fs.readFileSync(tokenFile, "utf8"));
      return stored.source === source ? stored : null;
    } catch {
      return null;
    }
  }

  async function activeToken() {
    const stored = readStored() || { source, token, refreshedAt: 0 };
    if (Date.now() - stored.refreshedAt < REFRESH_MS) return stored.token;
    try {
      const data = await getJson(`${API}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(stored.token)}`);
      fs.writeFileSync(tokenFile, JSON.stringify({ source, token: data.access_token, refreshedAt: Date.now() }));
      return data.access_token;
    } catch (error) {
      console.warn("Instagram token refresh skipped:", error.message);
      return stored.token;
    }
  }

  async function load() {
    try {
      const accessToken = await activeToken();
      const fields = "permalink,timestamp,media_product_type";
      const data = await getJson(`${API}/me/media?fields=${fields}&limit=${LIMIT}&access_token=${encodeURIComponent(accessToken)}`);
      const items = (data.data || [])
        .map((media) => {
          const link = parseInstagramUrl(media.permalink);
          if (!link) return null;
          const type = media.media_product_type === "REELS" ? "reel" : link.type;
          return { ...link, type, date: Date.parse(media.timestamp) || 0 };
        })
        .filter(Boolean)
        .sort((a, b) => b.date - a.date);
      cache = { items, expires: Date.now() + CACHE_MS };
      status = { enabled: true, ok: true, error: "" };
    } catch (error) {
      cache = { items: cache.items, expires: Date.now() + RETRY_MS };
      status = { enabled: true, ok: false, error: error.message };
      console.warn("Instagram sync failed:", error.message);
    }
  }

  async function latest() {
    if (!token) return null;
    if (Date.now() >= cache.expires) {
      pending ||= load().finally(() => {
        pending = null;
      });
      await pending;
    }
    return cache.items?.length ? cache.items : null;
  }

  return {
    status: () => status,
    latest,
    feed: async (links) => (await latest()) || toFeed(links),
  };
}
