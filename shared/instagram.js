const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const INSTAGRAM_EPOCH = 1314220021721;
const LINK_PATTERN = /^https?:\/\/(?:www\.)?instagram\.com\/(?:[\w.]+\/)?(p|reel|reels|tv)\/([\w-]+)/i;

export function parseInstagramUrl(value) {
  const match = String(value || "").trim().match(LINK_PATTERN);
  if (!match) return null;
  const type = match[1].toLowerCase().startsWith("reel") ? "reel" : "post";
  const code = match[2];
  return {
    code,
    type,
    url: `https://www.instagram.com/${type === "reel" ? "reel" : "p"}/${code}/`,
  };
}

export function publishedAt(code) {
  if (!code || code.length > 12) return 0;
  let id = 0n;
  for (const char of code) {
    const index = ALPHABET.indexOf(char);
    if (index < 0) return 0;
    id = id * 64n + BigInt(index);
  }
  return Number(id >> 23n) + INSTAGRAM_EPOCH;
}

export function toFeed(urls) {
  const seen = new Set();
  return urls
    .map(parseInstagramUrl)
    .filter((item) => item && !seen.has(item.code) && seen.add(item.code))
    .map((item) => ({ ...item, date: publishedAt(item.code) }))
    .sort((a, b) => b.date - a.date);
}
