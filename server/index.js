import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import multer from "multer";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";
import { parseInstagramUrl, toFeed } from "../shared/instagram.js";
import { createInstagramSync, DEFAULT_LINKS } from "./instagram.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, "data");
const UPLOAD_DIR = path.join(__dirname, "uploads");
const DIST_DIR = path.join(__dirname, "..", "dist");
const PORT = process.env.PORT || 5000;
fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const DB_FILE = path.join(DATA_DIR, "db.json");
const id = () => crypto.randomUUID();
const rng = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const P = (n) => `/Portfolio/${n}.jpg`;
const cat = (category, srcs) => srcs.map((src) => ({ id: id(), src, category }));

function seed() {
  const username = process.env.ADMIN_USERNAME || "iabidgulzar";
  const password = process.env.ADMIN_PASSWORD || "iabidgulzar@123";
  return {
    admin: {
      username,
      hash: bcrypt.hashSync(password, 10),
      isDefault: false,
    },
    messages: [],
    gallery: [
      ...cat("Kitchens", ["/herokitchen1.jpg", "/herokitchen2.jpg", "/herokitchen4.jpg", ...[3, 4, 5, 17, 19, 18, 20, 21, ...rng(66, 70)].map(P)]),
      ...cat("Wardrobes", ["/Fitted Wardrobes.jpg", ...[2, 50, 42, ...rng(51, 65)].map(P)]),
      ...cat("Furniture", [...[...rng(71, 79), ...rng(81, 86)].map(P), "/Bespoke Furniture img.webp"]),
      ...cat("Restoration", ["/Restoration.jpg", ...rng(87, 103).map(P)]),
    ],
    services: [
      { id: id(), title: "Custom Kitchens", text: "Cabinetry designed and built around how you actually cook — from layout to the last drawer pull.", image: "/herokitchen2.jpg" },
      { id: id(), title: "Fitted Wardrobes", text: "Storage that fits the room exactly, floor to ceiling, with no wasted corners.", image: "/Fitted Wardrobes.jpg" },
      { id: id(), title: "Bespoke Furniture", text: "Tables, shelving, and one-off pieces built to a size, wood, and finish you choose.", image: "/Bespoke Furniture img.webp" },
      { id: id(), title: "Restoration", text: "Bringing older pieces and fittings back to life, matched to their original joinery and finish.", image: "/Restoration.jpg" },
    ],
  };
}

let db = fs.existsSync(DB_FILE) ? JSON.parse(fs.readFileSync(DB_FILE, "utf8")) : seed();
function save() {
  fs.writeFileSync(DB_FILE + ".tmp", JSON.stringify(db, null, 2));
  fs.renameSync(DB_FILE + ".tmp", DB_FILE);
}
if (!Array.isArray(db.instagram)) db.instagram = [...DEFAULT_LINKS];
save();

const instagram = createInstagramSync({
  token: process.env.INSTAGRAM_TOKEN,
  tokenFile: path.join(DATA_DIR, "instagram-token.json"),
});

const SECRET_FILE = path.join(DATA_DIR, "secret.txt");
const JWT_SECRET =
  process.env.JWT_SECRET ||
  (fs.existsSync(SECRET_FILE)
    ? fs.readFileSync(SECRET_FILE, "utf8")
    : (() => {
        const s = crypto.randomBytes(48).toString("hex");
        fs.writeFileSync(SECRET_FILE, s);
        return s;
      })());

function requireAuth(req, res, next) {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  try {
    jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Please log in again." });
  }
}

function limiter(max, windowMs) {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    const h = hits.get(req.ip);
    if (!h || now > h.reset) hits.set(req.ip, { n: 1, reset: now + windowMs });
    else if (++h.n > max) return res.status(429).json({ error: "Too many attempts. Try again later." });
    next();
  };
}

const EXT = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };
const upload = multer({
  storage: multer.diskStorage({
    destination: UPLOAD_DIR,
    filename: (_req, file, cb) => cb(null, id() + EXT[file.mimetype]),
  }),
  fileFilter: (_req, file, cb) => cb(EXT[file.mimetype] ? null : new Error("Only JPG, PNG or WebP images are allowed."), !!EXT[file.mimetype]),
  limits: { fileSize: 8 * 1024 * 1024 },
});
const removeFile = (src) => {
  if (src?.startsWith("/uploads/")) fs.rm(path.join(UPLOAD_DIR, path.basename(src)), () => {});
};

const CATEGORIES = ["Kitchens", "Wardrobes", "Furniture", "Restoration"];
const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const app = express();
app.use(cors());
app.use(express.json({ limit: "100kb" }));
app.use("/uploads", express.static(UPLOAD_DIR, { maxAge: "7d" }));

app.post("/api/auth/login", limiter(10, 15 * 60 * 1000), (req, res) => {
  const { username, password } = req.body || {};
  if (username !== db.admin.username || !bcrypt.compareSync(String(password || ""), db.admin.hash))
    return res.status(401).json({ error: "Wrong username or password." });
  res.json({ token: jwt.sign({ sub: "admin" }, JWT_SECRET, { expiresIn: "12h" }), isDefault: db.admin.isDefault });
});

app.post("/api/auth/password", requireAuth, (req, res) => {
  const { current, next } = req.body || {};
  if (!bcrypt.compareSync(String(current || ""), db.admin.hash)) return res.status(400).json({ error: "Current password is wrong." });
  if (typeof next !== "string" || next.length < 8) return res.status(400).json({ error: "New password must be at least 8 characters." });
  db.admin.hash = bcrypt.hashSync(next, 10);
  db.admin.isDefault = false;
  save();
  res.json({ ok: true });
});

app.get("/api/gallery", (_req, res) => res.json(db.gallery));
app.get("/api/services", (_req, res) => res.json(db.services));

app.get("/api/instagram", async (_req, res) => res.json(await instagram.feed(db.instagram)));

app.get("/api/admin/instagram", requireAuth, async (_req, res) => {
  await instagram.latest();
  res.json({ items: toFeed(db.instagram), sync: instagram.status() });
});
app.post("/api/admin/instagram", requireAuth, (req, res) => {
  const link = parseInstagramUrl(req.body?.url);
  if (!link) return res.status(400).json({ error: "Paste a full Instagram post or reel link." });
  if (db.instagram.some((url) => parseInstagramUrl(url)?.code === link.code))
    return res.status(409).json({ error: "This link is already on the website." });
  db.instagram.unshift(link.url);
  save();
  res.status(201).json({ items: toFeed(db.instagram), sync: instagram.status() });
});
app.delete("/api/admin/instagram/:code", requireAuth, (req, res) => {
  db.instagram = db.instagram.filter((url) => parseInstagramUrl(url)?.code !== req.params.code);
  save();
  res.json({ items: toFeed(db.instagram), sync: instagram.status() });
});

app.post("/api/messages", limiter(5, 60 * 60 * 1000), (req, res) => {
  const b = req.body || {};
  if (b.company) return res.json({ ok: true });
  const m = {
    id: id(),
    firstName: str(b.firstName, 80),
    lastName: str(b.lastName, 80),
    email: str(b.email, 160),
    subject: str(b.subject, 160),
    message: str(b.message, 600),
    read: false,
    createdAt: new Date().toISOString(),
  };
  if (!m.firstName || !m.lastName || !m.subject || !m.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.email))
    return res.status(400).json({ error: "Please fill in all fields correctly." });
  db.messages.unshift(m);
  save();
  res.status(201).json({ ok: true });
});

app.get("/api/admin/stats", requireAuth, (_req, res) => {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    return { date: key, count: db.messages.filter((m) => m.createdAt.slice(0, 10) === key).length };
  });
  res.json({
    messages: { total: db.messages.length, unread: db.messages.filter((m) => !m.read).length },
    gallery: { total: db.gallery.length, byCategory: Object.fromEntries(CATEGORIES.map((c) => [c, db.gallery.filter((g) => g.category === c).length])) },
    services: db.services.length,
    recent: db.messages.slice(0, 5),
    days,
    isDefaultPassword: db.admin.isDefault,
  });
});

app.get("/api/messages", requireAuth, (_req, res) => res.json(db.messages));
app.patch("/api/messages/:id", requireAuth, (req, res) => {
  const m = db.messages.find((x) => x.id === req.params.id);
  if (!m) return res.status(404).json({ error: "Not found." });
  m.read = !!req.body.read;
  save();
  res.json(m);
});
app.delete("/api/messages/:id", requireAuth, (req, res) => {
  db.messages = db.messages.filter((x) => x.id !== req.params.id);
  save();
  res.json({ ok: true });
});

app.post("/api/gallery", requireAuth, upload.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "Choose an image." });
  const category = CATEGORIES.includes(req.body.category) ? req.body.category : "Kitchens";
  const item = { id: id(), src: "/uploads/" + req.file.filename, category };
  db.gallery.unshift(item);
  save();
  res.status(201).json(item);
});
app.patch("/api/gallery/:id", requireAuth, (req, res) => {
  const g = db.gallery.find((x) => x.id === req.params.id);
  if (!g || !CATEGORIES.includes(req.body.category)) return res.status(400).json({ error: "Invalid request." });
  g.category = req.body.category;
  save();
  res.json(g);
});
app.delete("/api/gallery/:id", requireAuth, (req, res) => {
  const g = db.gallery.find((x) => x.id === req.params.id);
  if (g) removeFile(g.src);
  db.gallery = db.gallery.filter((x) => x.id !== req.params.id);
  save();
  res.json({ ok: true });
});

function serviceFields(req) {
  return { title: str(req.body.title, 80), text: str(req.body.text, 400) };
}
app.post("/api/services", requireAuth, upload.single("image"), (req, res) => {
  const f = serviceFields(req);
  if (!f.title || !f.text) return res.status(400).json({ error: "Title and description are required." });
  const s = { id: id(), ...f, image: req.file ? "/uploads/" + req.file.filename : "" };
  db.services.push(s);
  save();
  res.status(201).json(s);
});
app.put("/api/services/:id", requireAuth, upload.single("image"), (req, res) => {
  const s = db.services.find((x) => x.id === req.params.id);
  const f = serviceFields(req);
  if (!s || !f.title || !f.text) return res.status(400).json({ error: "Title and description are required." });
  Object.assign(s, f);
  if (req.file) {
    removeFile(s.image);
    s.image = "/uploads/" + req.file.filename;
  }
  save();
  res.json(s);
});
app.delete("/api/services/:id", requireAuth, (req, res) => {
  const s = db.services.find((x) => x.id === req.params.id);
  if (s) removeFile(s.image);
  db.services = db.services.filter((x) => x.id !== req.params.id);
  save();
  res.json({ ok: true });
});

app.use("/api", (_req, res) => res.status(404).json({ error: "Not found." }));

if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.use((_req, res) => res.sendFile(path.join(DIST_DIR, "index.html")));
}

app.use((err, _req, res, _next) => res.status(400).json({ error: err.message || "Something went wrong." }));

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
  console.log(`Admin login username: ${db.admin.username}`);
});
