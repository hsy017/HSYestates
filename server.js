const http = require("node:http");
const crypto = require("node:crypto");
const fs = require("node:fs");
const fsp = require("node:fs/promises");
const path = require("node:path");
const { promisify } = require("node:util");

const scryptAsync = promisify(crypto.scrypt);

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "127.0.0.1";
const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, "data");
const DB_PATH = path.join(DATA_DIR, "db.json");
const SESSION_COOKIE = "hsy_sid";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days
const MAX_BODY_BYTES = 1024 * 1024; // 1 MB

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

const ALLOWED_STATIC_FILES = new Set([
  "home.html",
  "index.html",
  "listings.html",
  "profile.html",
  "auth.html",
  "privacy.html",
  "terms.html",
  "styles.css",
  "script.js",
  "profile.js",
  "auth.js"
]);

const shot = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

const DEFAULT_GALLERY = [
  shot("photo-1600585154340-be6161a56a0c"),
  shot("photo-1600607687939-ce8a6c25118c"),
  shot("photo-1600566753086-00f18fb6b3ea")
];

const INITIAL_PROPERTIES = [
  {
    id: "p1",
    title: "Willow Creek Residence",
    status: "sale",
    type: "house",
    price: 875000,
    address: "18 Willow Creek Drive",
    city: "Metropolis",
    region: "NY",
    zip: "10012",
    beds: 4,
    baths: 3,
    sqft: 2860,
    featured: true,
    yearBuilt: 2018,
    parking: "2-car garage",
    description: "A sunlit family house on a quiet Metropolis street, with a chef's kitchen, a private garden, and a primary suite that opens to the yard.",
    amenities: ["Pool", "Garage", "Smart Home", "Garden", "Fireplace"],
    images: [
      shot("photo-1600596542815-ffad4c1539a9"),
      shot("photo-1600585154340-be6161a56a0c"),
      shot("photo-1600210492486-724fe5c67fb0"),
      shot("photo-1600566753086-00f18fb6b3ea")
    ]
  },
  {
    id: "p2",
    title: "The Mercer Loft",
    status: "rent",
    type: "apartment",
    price: 3450,
    estimateValue: 725000,
    address: "41 Mercer Street, Apt 6C",
    city: "Brooklyn",
    region: "NY",
    zip: "11201",
    beds: 2,
    baths: 2,
    sqft: 1180,
    featured: true,
    yearBuilt: 2016,
    parking: "Street permit",
    description: "A corner loft with tall windows, a renovated kitchen, and a balcony over a tree-lined Brooklyn block. Pets are welcome, and the gym is downstairs.",
    amenities: ["Doorman", "Gym", "Pet Friendly", "Balcony", "Washer/Dryer"],
    images: [
      shot("photo-1560448204-e02f11c3d0e2"),
      shot("photo-1502672260266-1c1ef2d93688"),
      shot("photo-1522708323590-d24dbb6b0267"),
      shot("photo-1493809842364-78817add7ffb")
    ]
  },
  {
    id: "p3",
    title: "Solara Villa",
    status: "sale",
    type: "villa",
    price: 2450000,
    address: "900 Palm Bay Road",
    city: "Miami",
    region: "FL",
    zip: "33139",
    beds: 5,
    baths: 4.5,
    sqft: 5420,
    featured: true,
    yearBuilt: 2021,
    parking: "3-car garage",
    description: "A glass villa on a protected inlet, with a long pool, a summer kitchen, and a primary wing that faces the water.",
    amenities: ["Pool", "Waterfront", "Smart Home", "Gym", "Chef's Kitchen"],
    images: [
      shot("photo-1613490493576-7fde63acd811"),
      shot("photo-1613977257363-707ba9348227"),
      shot("photo-1512917774080-9991f1c4c750"),
      shot("photo-1600607687939-ce8a6c25118c")
    ]
  },
  {
    id: "p4",
    title: "The Lantern",
    status: "rent",
    type: "apartment",
    price: 2200,
    estimateValue: 390000,
    address: "800 N Lake Shore Drive, Apt 12F",
    city: "Chicago",
    region: "IL",
    zip: "60611",
    beds: 1,
    baths: 1,
    sqft: 760,
    featured: false,
    yearBuilt: 2009,
    parking: "Garage available",
    description: "A high-floor one-bedroom with a lake-facing living room, a full kitchen, and a separate nook that works as an office.",
    amenities: ["Doorman", "Gym", "Pet Friendly", "Workspace"],
    images: [
      shot("photo-1554995207-c18c203602cb"),
      shot("photo-1484154218962-a197022b5858"),
      shot("photo-1598928506311-c55ded91a20c"),
      shot("photo-1560185007-cde436f6a4d0")
    ]
  },
  {
    id: "p5",
    title: "Cedar Lane House",
    status: "sale",
    type: "house",
    price: 629000,
    address: "214 Cedar Lane",
    city: "Austin",
    region: "TX",
    zip: "78704",
    beds: 3,
    baths: 2,
    sqft: 1984,
    featured: false,
    yearBuilt: 1998,
    parking: "Driveway and carport",
    description: "A renovated South Austin bungalow with a wide front porch, a new kitchen, and a fenced backyard that is ready for pets.",
    amenities: ["Garden", "Fireplace", "Pet Friendly", "Garage", "Washer/Dryer"],
    images: [
      shot("photo-1564013799919-ab600027ffc6"),
      shot("photo-1570129477492-45c003edd2be"),
      shot("photo-1572120360610-d971b9d7767c"),
      shot("photo-1502005229762-cf1b2da7c5d6")
    ]
  },
  {
    id: "p6",
    title: "Palm Court Villa",
    status: "rent",
    type: "villa",
    price: 8500,
    estimateValue: 1980000,
    address: "77 Coast Walk",
    city: "San Diego",
    region: "CA",
    zip: "92130",
    beds: 4,
    baths: 3.5,
    sqft: 4100,
    featured: true,
    yearBuilt: 2019,
    parking: "2-car garage",
    description: "A furnished coastal villa with a courtyard pool, a media room, and canyon trails at the end of the block. Offered on a twelve-month lease.",
    amenities: ["Pool", "Smart Home", "Fireplace", "Garden", "EV Charging"],
    images: [
      shot("photo-1600585153490-76fb20a32601"),
      shot("photo-1600047509358-9dc75507daeb"),
      shot("photo-1600607687920-4e2a09cf159d"),
      shot("photo-1616594039964-ae9021a400a0")
    ]
  },
  {
    id: "p7",
    title: "Brookside Family Home",
    status: "sale",
    type: "house",
    price: 548000,
    address: "16 Brookside Court",
    city: "Denver",
    region: "CO",
    zip: "80211",
    beds: 3,
    baths: 2.5,
    sqft: 2140,
    featured: false,
    yearBuilt: 2006,
    parking: "2-car garage",
    description: "A Highlands house with mountain light, a finished lower level, and a kitchen that opens onto a deck close to parks and the rail line.",
    amenities: ["Garage", "Fireplace", "Garden", "Washer/Dryer", "Workspace"],
    images: [
      shot("photo-1580587771525-78b9dba3b914"),
      shot("photo-1449844908441-8829872d2607"),
      shot("photo-1600210492493-0946911123ea"),
      shot("photo-1600585154526-990dced4db0d")
    ]
  },
  {
    id: "p8",
    title: "Atelier 12",
    status: "sale",
    type: "apartment",
    price: 465000,
    address: "1200 Western Avenue, Unit 12",
    city: "Seattle",
    region: "WA",
    zip: "98101",
    beds: 2,
    baths: 2,
    sqft: 1040,
    featured: false,
    yearBuilt: 2014,
    parking: "1 secured space",
    description: "A concrete-and-oak condo in Belltown with a covered balcony, in-unit laundry, and a secure lobby. One parking space is included.",
    amenities: ["Gym", "Balcony", "Pet Friendly", "Security", "Washer/Dryer"],
    images: [
      shot("photo-1600121848594-d8644e57abab"),
      shot("photo-1560185127-6ed189bf02f4"),
      shot("photo-1600573472592-401b489a3cdc"),
      shot("photo-1600566753190-17f0baa2a6c3")
    ]
  },
  {
    id: "p9",
    title: "Northshore Glass House",
    status: "sale",
    type: "villa",
    price: 1680000,
    address: "5 Northshore Terrace",
    city: "Los Angeles",
    region: "CA",
    zip: "90069",
    beds: 4,
    baths: 4,
    sqft: 3720,
    featured: false,
    yearBuilt: 2020,
    parking: "2-car garage",
    description: "A hillside villa with a lap pool, a glass great room, and a quiet office suite. On clear evenings the view runs toward the basin.",
    amenities: ["Pool", "Smart Home", "Gym", "Chef's Kitchen", "Security"],
    images: [
      shot("photo-1600047509807-ba8f99d2cdbc"),
      shot("photo-1600585152220-90363fe7e115"),
      shot("photo-1616137466211-f939a420be84"),
      shot("photo-1600210492486-724fe5c67fb0")
    ]
  },
  {
    id: "p10",
    title: "Cedar Ridge Modern",
    status: "sale",
    type: "house",
    price: 940000,
    address: "74 Cedar Ridge Lane",
    city: "Portland",
    region: "OR",
    zip: "97209",
    beds: 4,
    baths: 3,
    sqft: 2950,
    featured: false,
    yearBuilt: 2022,
    parking: "2-car garage",
    description: "A cedar-clad contemporary home overlooking Forest Park with radiant floors, a covered deck, and a dedicated studio office.",
    amenities: ["Garage", "Smart Home", "Fireplace", "Workspace", "EV Charging"],
    images: [
      shot("photo-1600585154340-be6161a56a0c"),
      shot("photo-1600566753086-00f18fb6b3ea"),
      shot("photo-1600210492486-724fe5c67fb0"),
      shot("photo-1600607687939-ce8a6c25118c")
    ]
  },
  {
    id: "p11",
    title: "The Sutton Penthouse",
    status: "rent",
    type: "apartment",
    price: 5200,
    estimateValue: 1350000,
    address: "210 East 58th Street, PH-B",
    city: "Metropolis",
    region: "NY",
    zip: "10022",
    beds: 3,
    baths: 2.5,
    sqft: 1840,
    featured: true,
    yearBuilt: 2021,
    parking: "Valet garage",
    description: "A top-floor residence with wraparound terrace views, custom millwork, private elevator access, and full concierge service.",
    amenities: ["Doorman", "Gym", "Balcony", "Chef's Kitchen", "Security"],
    images: [
      shot("photo-1502672260266-1c1ef2d93688"),
      shot("photo-1560448204-e02f11c3d0e2"),
      shot("photo-1522708323590-d24dbb6b0267"),
      shot("photo-1493809842364-78817add7ffb")
    ]
  },
  {
    id: "p12",
    title: "Bayside Courtyard Villa",
    status: "sale",
    type: "villa",
    price: 1890000,
    address: "312 Bayside Drive",
    city: "Miami",
    region: "FL",
    zip: "33131",
    beds: 4,
    baths: 4,
    sqft: 4350,
    featured: false,
    yearBuilt: 2023,
    parking: "2-car garage",
    description: "An architectural courtyard villa steps from the bay, featuring limestone terraces, a plunge pool, and hurricane-rated glass.",
    amenities: ["Pool", "Waterfront", "Garden", "Smart Home", "Security"],
    images: [
      shot("photo-1613490493576-7fde63acd811"),
      shot("photo-1600585153490-76fb20a32601"),
      shot("photo-1600047509358-9dc75507daeb"),
      shot("photo-1600607687920-4e2a09cf159d")
    ]
  }
];

async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = await scryptAsync(password, salt, 64);
  return `${salt}:${derived.toString("hex")}`;
}

async function verifyPassword(password, storedHash) {
  if (typeof storedHash !== "string" || !storedHash.includes(":")) return false;
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const keyBuffer = Buffer.from(keyHex, "hex");
  const derived = await scryptAsync(password, salt, keyBuffer.length);
  if (derived.length !== keyBuffer.length) return false;
  return crypto.timingSafeEqual(keyBuffer, derived);
}

function initialsFor(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "HS";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    initials: initialsFor(user.name),
    phone: user.phone || "",
    gender: user.gender || "",
    profession: user.profession || "",
    avatarUrl: user.avatarUrl || ""
  };
}

function sanitizeAvatarUrl(url) {
  const trimmed = String(url || "").trim();
  if (!trimmed) return "";
  if (/^https?:\/\/[^\s"'<>]+$/i.test(trimmed)) return trimmed.slice(0, 500);
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(trimmed) && trimmed.length <= 700000) {
    return trimmed;
  }
  return null;
}

function sanitizeImageUrl(url) {
  const trimmed = String(url || "").trim();
  return /^https?:\/\/[^\s"'<>]+$/i.test(trimmed) ? trimmed : "";
}

let db = null;
let writeChain = Promise.resolve();

async function persistDb() {
  writeChain = writeChain.then(async () => {
    await fsp.mkdir(DATA_DIR, { recursive: true });
    const tmpPath = `${DB_PATH}.tmp`;
    await fsp.writeFile(tmpPath, JSON.stringify(db, null, 2), "utf8");
    await fsp.rename(tmpPath, DB_PATH);
  });
  return writeChain;
}

async function loadDb() {
  await fsp.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fsp.readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw);
    db = {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      sessions: parsed.sessions && typeof parsed.sessions === "object" ? parsed.sessions : {},
      properties: Array.isArray(parsed.properties) && parsed.properties.length ? parsed.properties : structuredClone(INITIAL_PROPERTIES),
      savedByUser: parsed.savedByUser && typeof parsed.savedByUser === "object" ? parsed.savedByUser : {},
      tours: Array.isArray(parsed.tours) ? parsed.tours : [],
      offers: Array.isArray(parsed.offers) ? parsed.offers : [],
      newsletter: Array.isArray(parsed.newsletter) ? parsed.newsletter : []
    };
  } catch (err) {
    const demoPasswordHash = await hashPassword("password123");
    db = {
      users: [
        {
          id: "user-demo",
          name: "Demo Buyer",
          email: "demo@hsyestates.com",
          passwordHash: demoPasswordHash,
          createdAt: Date.now()
        }
      ],
      sessions: {},
      properties: structuredClone(INITIAL_PROPERTIES),
      savedByUser: {},
      tours: [],
      offers: [],
      newsletter: []
    };
    await persistDb();
  }

  // Ensure demo account exists with hashed password
  if (!db.users.some((u) => u.email.toLowerCase() === "demo@hsyestates.com")) {
    db.users.unshift({
      id: "user-demo",
      name: "Demo Buyer",
      email: "demo@hsyestates.com",
      passwordHash: await hashPassword("password123"),
      createdAt: Date.now()
    });
    await persistDb();
  }

  // Ensure any newly added seed properties exist
  const existingIds = new Set(db.properties.map((p) => p.id));
  const missingSeeds = INITIAL_PROPERTIES.filter((p) => !existingIds.has(p.id));
  if (missingSeeds.length) {
    db.properties.push(...structuredClone(missingSeeds));
    await persistDb();
  }
}

function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader) return cookies;
  cookieHeader.split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx < 0) return;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      cookies[key] = decodeURIComponent(val);
    } catch (e) {
      cookies[key] = val;
    }
  });
  return cookies;
}

function setSessionCookie(res, token, remember) {
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax"
  ];
  if (remember) parts.push(`Max-Age=${SESSION_MAX_AGE_SECONDS}`);
  res.setHeader("Set-Cookie", parts.join("; "));
}

function clearSessionCookie(res) {
  res.setHeader(
    "Set-Cookie",
    `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
  );
}

function getAuthenticatedSession(req) {
  const cookies = parseCookies(req.headers.cookie);
  const token = cookies[SESSION_COOKIE];
  if (!token || !db.sessions[token]) return null;
  const session = db.sessions[token];
  if (session.expiresAt && session.expiresAt < Date.now()) {
    delete db.sessions[token];
    void persistDb();
    return null;
  }
  const user = db.users.find((u) => u.id === session.userId);
  if (!user) return null;
  return { token, user };
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error("BODY_TOO_LARGE"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      if (!chunks.length) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch (e) {
        reject(new Error("INVALID_JSON"));
      }
    });
    req.on("error", reject);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function propertyForClient(property, currentUser) {
  const copy = { ...property };
  if (copy.isCustom) {
    copy.canManage = !copy.ownerId || Boolean(currentUser && currentUser.id === copy.ownerId);
  } else {
    copy.canManage = false;
  }
  return copy;
}

function buildListingFromPayload(body, existing, currentUser) {
  const title = String(body.title || "").trim().slice(0, 80);
  const address = String(body.address || "").trim().slice(0, 120);
  const city = String(body.city || "").trim().slice(0, 60);
  const regionRaw = String(body.region || "").trim().slice(0, 20);
  const region = regionRaw.length && regionRaw.length <= 3 ? regionRaw.toUpperCase() : regionRaw;
  const zip = String(body.zip || "").trim().slice(0, 12);
  const status = body.status === "rent" ? "rent" : body.status === "sale" ? "sale" : null;
  const type = ["house", "apartment", "villa"].includes(body.type) ? body.type : null;
  const price = Number(body.price);
  const beds = Number(body.beds);
  const baths = Number(body.baths);
  const sqft = Number(body.sqft);
  const yearBuilt = Number(body.yearBuilt) || new Date().getFullYear();
  const parking = String(body.parking || "").trim().slice(0, 60) || "Ask an advisor";
  const description = String(body.description || "").trim().slice(0, 600);

  if (!title || !address || !city || !status || !type || !description) {
    return { error: "Please fill in all required listing fields." };
  }
  if (!Number.isFinite(price) || price <= 0 || !Number.isFinite(sqft) || sqft <= 0) {
    return { error: "Price and square footage must be positive numbers." };
  }
  if (!Number.isFinite(beds) || beds < 0 || !Number.isFinite(baths) || baths < 0) {
    return { error: "Beds and baths must be non-negative numbers." };
  }

  const rawImages = Array.isArray(body.images) ? body.images : [];
  const images = rawImages.map(sanitizeImageUrl).filter(Boolean);
  if (!images.length) {
    images.push(...DEFAULT_GALLERY);
  } else {
    DEFAULT_GALLERY.forEach((fallback) => {
      if (images.length < 3 && !images.includes(fallback)) images.push(fallback);
    });
  }

  const amenities = Array.isArray(body.amenities)
    ? body.amenities.map((a) => String(a || "").trim()).filter(Boolean).slice(0, 20)
    : [];

  const property = {
    id: existing ? existing.id : `custom-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`,
    isCustom: true,
    ownerId: existing ? existing.ownerId : currentUser ? currentUser.id : null,
    title,
    status,
    type,
    price: Math.round(price),
    address,
    city,
    region,
    zip,
    beds,
    baths,
    sqft: Math.round(sqft),
    featured: Boolean(body.featured),
    yearBuilt: Math.round(yearBuilt),
    parking,
    description,
    amenities: amenities.length ? amenities : ["Washer/Dryer"],
    images,
    addedAt: existing?.addedAt || Date.now()
  };
  if (status === "rent") property.estimateValue = property.price * 200;
  return { property };
}

async function handleApi(req, res, urlObj) {
  const pathname = urlObj.pathname;
  const auth = getAuthenticatedSession(req);
  const currentUser = auth?.user || null;

  try {
    if (req.method === "GET" && pathname === "/api/health") {
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === "GET" && pathname === "/api/auth/me") {
      return sendJson(res, 200, { user: currentUser ? publicUser(currentUser) : null });
    }

    if (req.method === "PUT" && pathname === "/api/auth/profile") {
      if (!currentUser) {
        return sendJson(res, 401, { error: "Please log in to update your profile." });
      }
      const body = await readBody(req);
      const name = String(body.name || "").trim().slice(0, 80);
      const email = String(body.email || "").trim().toLowerCase().slice(0, 120);
      const phone = String(body.phone || "").trim().slice(0, 40);
      const gender = String(body.gender || "").trim().slice(0, 40);
      const profession = String(body.profession || "").trim().slice(0, 80);
      const avatarUrl = sanitizeAvatarUrl(body.avatarUrl);

      if (name.length < 2) {
        return sendJson(res, 400, { error: "Please enter your name (at least 2 characters)." });
      }
      if (!isValidEmail(email)) {
        return sendJson(res, 400, { error: "Please enter a valid email address." });
      }
      if (avatarUrl === null) {
        return sendJson(res, 400, { error: "Profile picture must be a valid image URL or uploaded photo." });
      }
      if (db.users.some((u) => u.id !== currentUser.id && u.email.toLowerCase() === email)) {
        return sendJson(res, 409, { error: "Another account is already using that email address." });
      }

      currentUser.name = name;
      currentUser.email = email;
      currentUser.phone = phone;
      currentUser.gender = gender;
      currentUser.profession = profession;
      currentUser.avatarUrl = avatarUrl;
      await persistDb();
      return sendJson(res, 200, { user: publicUser(currentUser) });
    }

    if (req.method === "POST" && pathname === "/api/auth/signup") {
      const body = await readBody(req);
      const name = String(body.name || "").trim().slice(0, 80);
      const email = String(body.email || "").trim().toLowerCase().slice(0, 120);
      const password = String(body.password || "");
      const remember = body.remember !== false;

      if (!name || !isValidEmail(email)) {
        return sendJson(res, 400, { error: "Please enter a valid name and email address." });
      }
      if (password.length < 6 || password.length > 128) {
        return sendJson(res, 400, { error: "Password must be between 6 and 128 characters." });
      }
      if (db.users.some((u) => u.email.toLowerCase() === email)) {
        return sendJson(res, 409, { error: "An account with this email already exists. Please log in instead." });
      }

      const passwordHash = await hashPassword(password);
      const user = {
        id: `user-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`,
        name,
        email,
        passwordHash,
        createdAt: Date.now()
      };
      db.users.push(user);

      const token = crypto.randomBytes(32).toString("hex");
      db.sessions[token] = {
        userId: user.id,
        expiresAt: Date.now() + SESSION_MAX_AGE_SECONDS * 1000
      };
      await persistDb();

      setSessionCookie(res, token, remember);
      return sendJson(res, 201, { user: publicUser(user) });
    }

    if (req.method === "POST" && pathname === "/api/auth/login") {
      const body = await readBody(req);
      const email = String(body.email || "").trim().toLowerCase();
      const password = String(body.password || "");
      const remember = body.remember !== false;

      const user = db.users.find((u) => u.email.toLowerCase() === email);
      if (!user || !(await verifyPassword(password, user.passwordHash))) {
        return sendJson(res, 401, { error: "Invalid email or password." });
      }

      const token = crypto.randomBytes(32).toString("hex");
      db.sessions[token] = {
        userId: user.id,
        expiresAt: Date.now() + SESSION_MAX_AGE_SECONDS * 1000
      };
      await persistDb();

      setSessionCookie(res, token, remember);
      return sendJson(res, 200, { user: publicUser(user) });
    }

    if (req.method === "POST" && pathname === "/api/auth/logout") {
      if (auth?.token) {
        delete db.sessions[auth.token];
        await persistDb();
      }
      clearSessionCookie(res);
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === "GET" && pathname === "/api/listings") {
      return sendJson(res, 200, {
        properties: db.properties.map((p) => propertyForClient(p, currentUser))
      });
    }

    if (req.method === "POST" && pathname === "/api/listings") {
      const body = await readBody(req);
      const { property, error } = buildListingFromPayload(body, null, currentUser);
      if (error) return sendJson(res, 400, { error });
      db.properties.unshift(property);
      await persistDb();
      return sendJson(res, 201, { property: propertyForClient(property, currentUser) });
    }

    if (pathname.startsWith("/api/listings/")) {
      const id = decodeURIComponent(pathname.slice("/api/listings/".length));
      const index = db.properties.findIndex((p) => p.id === id);
      if (index < 0) return sendJson(res, 404, { error: "Listing not found." });
      const existing = db.properties[index];
      if (!existing.isCustom) return sendJson(res, 403, { error: "Built-in listings cannot be modified." });
      if (existing.ownerId && (!currentUser || currentUser.id !== existing.ownerId)) {
        return sendJson(res, 403, { error: "You can only modify listings created by your account." });
      }

      if (req.method === "PUT") {
        const body = await readBody(req);
        const { property, error } = buildListingFromPayload(body, existing, currentUser);
        if (error) return sendJson(res, 400, { error });
        db.properties[index] = property;
        await persistDb();
        return sendJson(res, 200, { property: propertyForClient(property, currentUser) });
      }

      if (req.method === "DELETE") {
        db.properties.splice(index, 1);
        Object.keys(db.savedByUser).forEach((uid) => {
          db.savedByUser[uid] = db.savedByUser[uid].filter((item) => item !== id);
        });
        await persistDb();
        return sendJson(res, 200, { ok: true });
      }
    }

    if (req.method === "GET" && pathname === "/api/saved") {
      if (!currentUser) return sendJson(res, 200, { saved: [] });
      return sendJson(res, 200, { saved: db.savedByUser[currentUser.id] || [] });
    }

    if (req.method === "PUT" && pathname === "/api/saved") {
      if (!currentUser) return sendJson(res, 401, { error: "Sign in to sync saved homes." });
      const body = await readBody(req);
      const validIds = new Set(db.properties.map((p) => p.id));
      const saved = Array.isArray(body.saved)
        ? [...new Set(body.saved.map(String).filter((id) => validIds.has(id)))]
        : [];
      db.savedByUser[currentUser.id] = saved;
      await persistDb();
      return sendJson(res, 200, { saved });
    }

    if (req.method === "GET" && pathname === "/api/tours") {
      if (!currentUser) return sendJson(res, 200, { tours: [] });
      const tours = db.tours.filter((t) => t.userId === currentUser.id);
      return sendJson(res, 200, { tours });
    }

    if (req.method === "POST" && pathname === "/api/tours") {
      const body = await readBody(req);
      const property = db.properties.find((p) => p.id === body.propertyId);
      if (!property) return sendJson(res, 404, { error: "Property not found." });
      const name = String(body.name || "").trim().slice(0, 80);
      const email = String(body.email || "").trim().slice(0, 120);
      const date = String(body.date || "");
      const message = String(body.message || "").trim().slice(0, 400);

      const selected = new Date(`${date}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (!name || !isValidEmail(email) || Number.isNaN(selected.getTime()) || selected < today) {
        return sendJson(res, 400, { error: "Provide a valid name, email, and today or future date." });
      }
      const prettyDate = selected.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
      });
      const tour = {
        id: `tour-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`,
        userId: currentUser ? currentUser.id : null,
        propertyId: property.id,
        propertyTitle: property.title,
        name,
        email,
        date,
        prettyDate,
        message,
        createdAt: Date.now()
      };
      if (currentUser) {
        db.tours = [tour, ...db.tours.filter((t) => !(t.userId === currentUser.id && t.propertyId === property.id))];
      } else {
        db.tours.unshift(tour);
      }
      await persistDb();
      return sendJson(res, 201, { tour });
    }

    if (req.method === "DELETE" && pathname.startsWith("/api/tours/")) {
      const id = decodeURIComponent(pathname.slice("/api/tours/".length));
      const idx = db.tours.findIndex((t) => t.id === id);
      if (idx < 0) return sendJson(res, 404, { error: "Tour request not found." });
      const existing = db.tours[idx];
      if (existing.userId && (!currentUser || currentUser.id !== existing.userId)) {
        return sendJson(res, 403, { error: "Forbidden." });
      }
      db.tours.splice(idx, 1);
      await persistDb();
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === "GET" && pathname === "/api/offers") {
      if (!currentUser) return sendJson(res, 401, { error: "Authentication required." });
      const offers = db.offers.filter((o) => o.userId === currentUser.id);
      return sendJson(res, 200, { offers });
    }

    if (req.method === "POST" && pathname === "/api/offers") {
      if (!currentUser) return sendJson(res, 401, { error: "Please log in or sign up to buy a property." });
      const body = await readBody(req);
      const property = db.properties.find((p) => p.id === body.propertyId);
      if (!property) return sendJson(res, 404, { error: "Property not found." });
      const name = String(body.name || currentUser.name).trim().slice(0, 80);
      const email = String(body.email || currentUser.email).trim().slice(0, 120);
      const amount = Number(body.amount);
      const method = String(body.method || "").trim().slice(0, 60);
      const notes = String(body.notes || "").trim().slice(0, 400);

      if (!name || !isValidEmail(email) || !Number.isFinite(amount) || amount <= 0 || !method) {
        return sendJson(res, 400, { error: "Please provide valid offer details." });
      }

      const offer = {
        id: `offer-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`,
        userId: currentUser.id,
        propertyId: property.id,
        propertyTitle: property.title,
        status: property.status,
        name,
        email,
        amount: Math.round(amount),
        method,
        notes,
        createdAt: Date.now()
      };
      db.offers.unshift(offer);
      await persistDb();
      return sendJson(res, 201, { offer });
    }

    if (req.method === "POST" && pathname === "/api/newsletter") {
      const body = await readBody(req);
      const email = String(body.email || "").trim().toLowerCase().slice(0, 120);
      if (!isValidEmail(email)) {
        return sendJson(res, 400, { error: "Please enter a valid email address." });
      }
      if (!db.newsletter.some((entry) => entry.email === email)) {
        db.newsletter.push({ email, subscribedAt: Date.now() });
        await persistDb();
      }
      return sendJson(res, 201, { ok: true });
    }

    return sendJson(res, 404, { error: "API endpoint not found." });
  } catch (err) {
    if (err.message === "BODY_TOO_LARGE") return sendJson(res, 413, { error: "Request body too large." });
    if (err.message === "INVALID_JSON") return sendJson(res, 400, { error: "Invalid JSON body." });
    console.error("API error:", err);
    return sendJson(res, 500, { error: "Internal server error." });
  }
}

function serveStatic(req, res, pathname) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method Not Allowed");
    return;
  }

  let relative = pathname === "/" ? "home.html" : pathname.replace(/^\/+/, "");
  if (relative.includes("..") || relative.includes("/") || relative.includes("\\")) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }
  if (!ALLOWED_STATIC_FILES.has(relative)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not Found");
    return;
  }

  const filePath = path.join(ROOT_DIR, relative);
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not Found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Content-Length": content.length,
      "X-Content-Type-Options": "nosniff"
    });
    if (req.method === "HEAD") res.end();
    else res.end(content);
  });
}

async function startServer() {
  await loadDb();
  const server = http.createServer((req, res) => {
    const urlObj = new URL(req.url || "/", `http://${req.headers.host || `${HOST}:${PORT}`}`);
    if (urlObj.pathname.startsWith("/api/")) {
      void handleApi(req, res, urlObj);
    } else {
      serveStatic(req, res, urlObj.pathname);
    }
  });

  server.listen(PORT, HOST, () => {
    console.log(`HSYestates server running at http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
