/* HSYestates listings
   Edit SETTINGS to change the mortgage rate.
   Edit `properties` to change the homes on the board.
   Page copy lives in index.html. Colors live in styles.css. */

const SETTINGS = {
  interestRate: 0.065
};

const TYPE_LABELS = {
  house: "House",
  apartment: "Apartment",
  villa: "Villa"
};

const STATUS_LABELS = {
  sale: "For Sale",
  rent: "For Rent"
};

const STORAGE_KEYS = {
  saved: "hsy-saved",
  custom: "hsy-custom-listings",
  tours: "hsy-tours",
  compare: "hsy-compare",
  cookies: "hsy-cookies"
};

const AMENITY_OPTIONS = [
  "Pool",
  "Garage",
  "Smart Home",
  "Garden",
  "Fireplace",
  "Gym",
  "Pet Friendly",
  "Balcony",
  "Washer/Dryer",
  "Workspace",
  "Waterfront",
  "EV Charging"
];

const ICONS = {
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.2s-6.6-4.1-6.6-8.2A3.6 3.6 0 0 1 12 8.8a3.6 3.6 0 0 1 6.6 3.2c0 4.1-6.6 8.2-6.6 8.2z"/></svg>',
  compare: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M8 7h12m0 0-3-3m3 3-3 3M16 17H4m0 0 3-3m-3 3 3 3"/></svg>',
  bed: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M3 18v-5m0 0h18v5M3 13V9.5A1.5 1.5 0 0 1 4.5 8H10v5m11 5V13M14 8h4.5A1.5 1.5 0 0 1 21 9.5V13"/></svg>',
  bath: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M5 20v-1.5M19 20v-1.5M4 12h16v1.2A4.8 4.8 0 0 1 15.2 18H8.8A4.8 4.8 0 0 1 4 13.2V12zm3 0V7.2A2.2 2.2 0 0 1 9.2 5H10"/></svg>',
  area: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 12.4 11 15.4 16.5 9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

const shot = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

const FALLBACK_IMAGE = shot("photo-1564013799919-ab600027ffc6");

const DEFAULT_GALLERY = [
  shot("photo-1600585154340-be6161a56a0c"),
  shot("photo-1600607687939-ce8a6c25118c"),
  shot("photo-1600566753086-00f18fb6b3ea")
];

/* status: "sale" or "rent"
   type: "house", "apartment", or "villa"
   price: sale price, or monthly rent when status is "rent"
   estimateValue: rentals only — purchase price used by the mortgage sliders */
const properties = [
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

const moneyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

const state = {
  keyword: "",
  listingType: "all",
  propertyType: "all",
  minPrice: "",
  maxPrice: "",
  beds: 0,
  baths: 0,
  amenities: [],
  sort: "featured",
  featuredOnly: false,
  saved: [],
  compare: [],
  tours: [],
  offers: []
};

let currentUser = null;
let serverOnline = window.location.protocol !== "file:";
let activeId = null;
let galleryIndex = 0;
let downPayment = 20;
let loanYears = 30;
let highlightId = null;
let lastFocus = null;
let toastTimer = 0;
let drawerTab = "saved";

const overlays = {};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {}
}

function persistCustomListings() {
  const custom = properties.filter((property) => property.isCustom);
  writeStorage(STORAGE_KEYS.custom, custom);
}

async function apiRequest(endpoint, options = {}) {
  if (window.location.protocol === "file:") {
    serverOnline = false;
    throw new Error("Start the server with `node server.js` and open http://127.0.0.1:3000.");
  }
  const config = {
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  };
  const response = await fetch(endpoint, config);
  serverOnline = true;
  let data = {};
  try {
    data = await response.json();
  } catch (e) {}
  if (!response.ok) {
    const err = new Error(data.error || `Request failed (${response.status})`);
    err.status = response.status;
    throw err;
  }
  return data;
}

function getSession() {
  return currentUser;
}

function renderAuthHeader() {
  const session = getSession();
  const guestEl = document.getElementById("auth-guest");
  const userEl = document.getElementById("auth-user");
  const logoutBtn = document.getElementById("nav-logout");
  const avatarEl = document.getElementById("user-avatar");
  const nameEl = document.getElementById("user-name");
  if (guestEl) guestEl.hidden = Boolean(session);
  if (userEl) userEl.hidden = !session;
  if (logoutBtn) logoutBtn.hidden = !session;
  if (session && avatarEl && nameEl) {
    if (session.avatarUrl) {
      avatarEl.innerHTML = `<img src="${escapeHtml(session.avatarUrl)}" alt="${escapeHtml(session.name || "Profile")}">`;
    } else {
      avatarEl.textContent = session.initials || "HS";
    }
    nameEl.textContent = session.name || session.email;
  }
  document.querySelectorAll("[data-mobile-auth]").forEach((link) => {
    link.hidden = Boolean(session);
  });
  const mobileLogout = document.getElementById("mobile-logout");
  if (mobileLogout) mobileLogout.hidden = !session;
}

function money(value) {
  return moneyFormatter.format(Math.round(Number(value) || 0));
}

function formatPrice(property) {
  return property.status === "rent" ? `${money(property.price)}/mo` : money(property.price);
}

function formatNumber(value) {
  return Number.isInteger(value) ? String(value) : String(value);
}

function plural(value, singular) {
  return `${formatNumber(value)} ${value === 1 ? singular : `${singular}s`}`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fullAddress(property) {
  const cityLine = [property.city, property.region].filter(Boolean).join(", ");
  const tail = [cityLine, property.zip].filter(Boolean).join(" ");
  return [property.address, tail].filter(Boolean).join(", ");
}

function motion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: motion(), block: "start" });
}

function getById(id) {
  return properties.find((property) => property.id === id);
}

function rateLabel() {
  return `${(SETTINGS.interestRate * 100).toFixed(1)}%`;
}

function purchaseBasis(property) {
  if (property.status === "sale") return property.price;
  return property.estimateValue || property.price * 200;
}

function mortgagePayment(principal, years, annualRate) {
  const months = years * 12;
  if (principal <= 0 || months <= 0) return 0;
  const monthlyRate = annualRate / 12;
  if (monthlyRate === 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * factor) / (factor - 1);
}

function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function optionalImage(url) {
  const trimmed = String(url || "").trim();
  if (!trimmed) return "";
  return /^https?:\/\/[^\s"'<>]+$/i.test(trimmed) ? trimmed : "";
}

function galleryFor(primaryUrl, extraUrlsText) {
  const urls = [];
  const primary = optionalImage(primaryUrl);
  if (primary) urls.push(primary);
  String(extraUrlsText || "")
    .split(/[\n,]+/)
    .map((line) => optionalImage(line))
    .filter(Boolean)
    .forEach((url) => {
      if (!urls.includes(url)) urls.push(url);
    });
  if (!urls.length) return [...DEFAULT_GALLERY];
  DEFAULT_GALLERY.forEach((fallback) => {
    if (urls.length < 3 && !urls.includes(fallback)) urls.push(fallback);
  });
  return urls;
}

function isFiltered() {
  return Boolean(
    state.keyword.trim() ||
    state.listingType !== "all" ||
    state.propertyType !== "all" ||
    state.minPrice !== "" ||
    state.maxPrice !== "" ||
    state.beds !== 0 ||
    state.baths !== 0 ||
    state.amenities.length > 0 ||
    state.featuredOnly ||
    state.sort !== "featured"
  );
}

function matchesSearchText(property, query) {
  if (!query) return true;
  const haystack = [
    property.title,
    property.address,
    property.city,
    property.region,
    property.zip,
    property.description,
    property.type,
    property.status === "sale" ? "for sale buy" : "for rent rental",
    String(property.price),
    ...(property.amenities || [])
  ].join(" ").toLowerCase();
  return haystack.includes(query);
}

function getVisible() {
  const query = state.keyword.trim().toLowerCase();
  const min = state.minPrice === "" ? null : Number(state.minPrice);
  const max = state.maxPrice === "" ? null : Number(state.maxPrice);
  const filtered = properties.filter((property) => {
    if (state.featuredOnly && !property.featured) return false;
    if (state.listingType !== "all" && property.status !== state.listingType) return false;
    if (state.propertyType !== "all" && property.type !== state.propertyType) return false;
    if (state.beds && property.beds < state.beds) return false;
    if (state.baths && property.baths < state.baths) return false;
    if (min !== null && !Number.isNaN(min) && property.price < min) return false;
    if (max !== null && !Number.isNaN(max) && property.price > max) return false;
    if (state.amenities.length) {
      const propAmenities = new Set((property.amenities || []).map((a) => a.toLowerCase()));
      const hasAll = state.amenities.every((req) => propAmenities.has(req.toLowerCase()));
      if (!hasAll) return false;
    }
    return matchesSearchText(property, query);
  });

  return filtered
    .map((property, index) => ({ property, index }))
    .sort((a, b) => {
      if (state.sort === "price-asc") return a.property.price - b.property.price || a.index - b.index;
      if (state.sort === "price-desc") return b.property.price - a.property.price || a.index - b.index;
      if (state.sort === "newest") {
        return (b.property.yearBuilt || 0) - (a.property.yearBuilt || 0) ||
          (b.property.addedAt || 0) - (a.property.addedAt || 0) ||
          a.index - b.index;
      }
      if (state.sort === "sqft-desc") return (b.property.sqft || 0) - (a.property.sqft || 0) || a.index - b.index;
      const featured = Number(b.property.featured) - Number(a.property.featured);
      if (featured) return featured;
      return (b.property.addedAt || 0) - (a.property.addedAt || 0) || a.index - b.index;
    })
    .map((item) => item.property);
}

function syncUrlParams() {
  try {
    const params = new URLSearchParams();
    if (state.keyword.trim()) params.set("q", state.keyword.trim());
    if (state.listingType !== "all") params.set("listing", state.listingType);
    if (state.propertyType !== "all") params.set("type", state.propertyType);
    if (state.minPrice !== "") params.set("min", state.minPrice);
    if (state.maxPrice !== "") params.set("max", state.maxPrice);
    if (state.beds) params.set("beds", String(state.beds));
    if (state.baths) params.set("baths", String(state.baths));
    if (state.amenities.length) params.set("amenities", state.amenities.join(","));
    if (state.featuredOnly) params.set("featured", "1");
    if (state.sort !== "featured") params.set("sort", state.sort);
    const query = params.toString();
    const nextUrl = query ? `${window.location.pathname}?${query}${window.location.hash}` : `${window.location.pathname}${window.location.hash}`;
    window.history.replaceState(null, "", nextUrl);
  } catch (e) {}
}

function loadUrlParams() {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.has("q")) state.keyword = params.get("q") || "";
    const listing = params.get("listing");
    if (listing === "sale" || listing === "rent") state.listingType = listing;
    const type = params.get("type");
    if (type && TYPE_LABELS[type]) state.propertyType = type;
    if (params.has("min") && /^\d+$/.test(params.get("min") || "")) state.minPrice = params.get("min");
    if (params.has("max") && /^\d+$/.test(params.get("max") || "")) state.maxPrice = params.get("max");
    const beds = Number(params.get("beds"));
    if ([1, 2, 3, 4].includes(beds)) state.beds = beds;
    const baths = Number(params.get("baths"));
    if ([1, 2, 3].includes(baths)) state.baths = baths;
    const amenities = params.get("amenities");
    if (amenities) {
      const valid = new Set(AMENITY_OPTIONS);
      state.amenities = amenities.split(",").map((s) => s.trim()).filter((s) => valid.has(s));
    }
    if (params.get("featured") === "1") state.featuredOnly = true;
    const sort = params.get("sort");
    if (["featured", "newest", "price-asc", "price-desc", "sqft-desc"].includes(sort)) state.sort = sort;
  } catch (e) {}
}

function headingText() {
  if (state.featuredOnly) {
    if (state.listingType === "sale") return "Featured homes for sale";
    if (state.listingType === "rent") return "Featured rentals";
    return "Featured listings";
  }
  if (state.listingType === "sale" && state.propertyType !== "all") {
    return `${TYPE_LABELS[state.propertyType]}s for sale`;
  }
  if (state.listingType === "rent" && state.propertyType !== "all") {
    return `${TYPE_LABELS[state.propertyType]}s for rent`;
  }
  if (state.listingType === "sale") return "Homes for sale";
  if (state.listingType === "rent") return "Homes for rent";
  if (state.propertyType !== "all") return `${TYPE_LABELS[state.propertyType]}s`;
  return "All listings";
}

function syncCustomSelect(select) {
  const wrap = select?._customWrap;
  if (!wrap) return;
  const trigger = wrap.querySelector(".custom-select-trigger");
  const valueEl = wrap.querySelector(".custom-select-value");
  const selectedOption = select.options[select.selectedIndex] || select.options[0];
  if (valueEl) valueEl.textContent = selectedOption ? selectedOption.textContent : "";
  if (trigger) {
    const labelText = select.closest("label")?.childNodes[0]?.textContent?.trim() || select.getAttribute("aria-label") || "Option";
    trigger.setAttribute("aria-label", `${labelText}: ${selectedOption ? selectedOption.textContent : ""}`);
  }
  wrap.querySelectorAll(".custom-select-option").forEach((item) => {
    const isSelected = item.dataset.value === select.value;
    item.classList.toggle("is-selected", isSelected);
    item.setAttribute("aria-selected", String(isSelected));
  });
}

function syncAllCustomSelects() {
  document.querySelectorAll("select").forEach(syncCustomSelect);
}

function closeAllCustomSelects(except = null) {
  document.querySelectorAll(".custom-select.is-open").forEach((wrap) => {
    if (wrap === except) return;
    wrap.classList.remove("is-open");
    wrap.querySelector(".custom-select-trigger")?.setAttribute("aria-expanded", "false");
  });
}

function rebuildCustomSelectOptions(select) {
  const wrap = select?._customWrap;
  const menu = wrap?.querySelector(".custom-select-menu");
  if (!menu) return;
  menu.innerHTML = Array.from(select.options).map((opt) => `
    <li class="custom-select-option${opt.value === select.value ? " is-selected" : ""}" role="option" data-value="${escapeHtml(opt.value)}" aria-selected="${opt.value === select.value}">
      <span>${escapeHtml(opt.textContent)}</span>
      <svg class="custom-select-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 9.5 17 19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </li>
  `).join("");
  syncCustomSelect(select);
}

function initCustomSelects() {
  document.querySelectorAll("select").forEach((select) => {
    if (select._customWrap) return;
    const wrap = document.createElement("div");
    wrap.className = "custom-select";
    select.parentNode.insertBefore(wrap, select);
    wrap.appendChild(select);
    select.classList.add("native-select-hidden");
    select.tabIndex = -1;
    select.setAttribute("aria-hidden", "true");
    select._customWrap = wrap;

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "custom-select-trigger";
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    trigger.innerHTML = `
      <span class="custom-select-value"></span>
      <svg class="custom-select-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    `;

    const menu = document.createElement("ul");
    menu.className = "custom-select-menu";
    menu.setAttribute("role", "listbox");

    wrap.appendChild(trigger);
    wrap.appendChild(menu);
    rebuildCustomSelectOptions(select);

    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !wrap.classList.contains("is-open");
      closeAllCustomSelects(wrap);
      wrap.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });

    trigger.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const dir = e.key === "ArrowDown" ? 1 : -1;
        const nextIdx = (select.selectedIndex + dir + select.options.length) % select.options.length;
        select.selectedIndex = nextIdx;
        syncCustomSelect(select);
        select.dispatchEvent(new Event("change", { bubbles: true }));
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        trigger.click();
      }
    });

    menu.addEventListener("click", (e) => {
      const option = e.target.closest(".custom-select-option");
      if (!option) return;
      e.stopPropagation();
      const nextValue = option.dataset.value ?? "";
      const changed = select.value !== nextValue;
      select.value = nextValue;
      syncCustomSelect(select);
      closeAllCustomSelects();
      trigger.focus();
      if (changed) select.dispatchEvent(new Event("change", { bubbles: true }));
    });

    select.addEventListener("change", () => syncCustomSelect(select));
    if (select.form) {
      select.form.addEventListener("reset", () => queueMicrotask(() => syncCustomSelect(select)));
    }

    const observer = new MutationObserver(() => rebuildCustomSelectOptions(select));
    observer.observe(select, { childList: true });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".custom-select")) closeAllCustomSelects();
  });
}

function syncControls() {
  const keywordEl = document.getElementById("keyword");
  const listingTypeEl = document.getElementById("listing-type");
  const propertyTypeEl = document.getElementById("property-type");
  const minPriceEl = document.getElementById("min-price");
  const maxPriceEl = document.getElementById("max-price");
  const sortEl = document.getElementById("sort-select");
  if (keywordEl) keywordEl.value = state.keyword;
  if (listingTypeEl) listingTypeEl.value = state.listingType;
  if (propertyTypeEl) propertyTypeEl.value = state.propertyType;
  if (minPriceEl) minPriceEl.value = state.minPrice;
  if (maxPriceEl) maxPriceEl.value = state.maxPrice;
  if (sortEl) sortEl.value = state.sort;
  syncAllCustomSelects();
}

const preloadedCardImages = new Set();

function cardImageUrl(url) {
  const src = String(url || "");
  if (src.includes("images.unsplash.com/")) {
    return src.replace(/([?&])w=\d+/, "$1w=700").replace(/([?&])q=\d+/, "$1q=75");
  }
  return src;
}

function preloadSliderImages(list) {
  list.forEach((property) => {
    const thumb = cardImageUrl(property.images?.[0]);
    if (!thumb || preloadedCardImages.has(thumb)) return;
    preloadedCardImages.add(thumb);
    const img = new Image();
    img.decoding = "async";
    img.src = thumb;
  });
}

function cardHTML(property) {
  const saved = state.saved.includes(property.id);
  const compared = state.compare.includes(property.id);
  const featured = property.featured ? '<span class="badge badge-featured">Featured</span>' : "";
  const customBadge = property.isCustom ? '<span class="badge badge-custom">Community listing</span>' : "";
  const manageBar = property.isCustom && property.canManage !== false ? `
    <div class="card-manage">
      <span class="card-manage-tag">Custom listing</span>
      <div class="card-manage-btns">
        <button type="button" class="text-btn" data-edit="${escapeHtml(property.id)}">Edit</button>
        <button type="button" class="text-btn text-btn-danger" data-delete="${escapeHtml(property.id)}">Delete</button>
      </div>
    </div>
  ` : "";
  return `
    <article class="card${property.id === highlightId ? " is-new" : ""}" data-id="${escapeHtml(property.id)}" id="listing-${escapeHtml(property.id)}">
      <button type="button" class="card-open" data-open="${escapeHtml(property.id)}" aria-label="View ${escapeHtml(property.title)}">
        <span class="card-media">
          <img src="${escapeHtml(cardImageUrl(property.images[0]))}" alt="${escapeHtml(property.title)}" decoding="async">
          <span class="badge-row">
            <span class="badge badge-${property.status}">${STATUS_LABELS[property.status]}</span>
            ${featured}
            ${customBadge}
          </span>
        </span>
        <span class="card-copy">
          <strong class="price">${formatPrice(property)}</strong>
          <span class="card-title">${escapeHtml(property.title)}</span>
          <span class="address">${escapeHtml(fullAddress(property))}</span>
          <span class="stats">
            <span>${ICONS.bed}<span>${plural(property.beds, "Bed")}</span></span>
            <span>${ICONS.bath}<span>${plural(property.baths, "Bath")}</span></span>
            <span>${ICONS.area}<span>${Number(property.sqft).toLocaleString("en-US")} Sq. Ft.</span></span>
          </span>
        </span>
      </button>
      <div class="card-actions">
        <button type="button" class="compare-btn${compared ? " is-compared" : ""}" data-compare="${escapeHtml(property.id)}" aria-pressed="${compared}" aria-label="${compared ? "Remove from comparison:" : "Compare"} ${escapeHtml(property.title)}" title="${compared ? "Remove from comparison" : "Compare property"}">
          ${ICONS.compare}
        </button>
        <button type="button" class="heart${saved ? " is-saved" : ""}" data-save="${escapeHtml(property.id)}" aria-pressed="${saved}" aria-label="${saved ? "Remove" : "Save"} ${escapeHtml(property.title)}">
          ${ICONS.heart}
        </button>
      </div>
      <div class="card-cta">
        <button type="button" class="btn btn-buy" data-buy="${escapeHtml(property.id)}">
          ${property.status === "rent" ? "Apply to rent" : "Buy property"}
        </button>
      </div>
      ${manageBar}
    </article>
  `;
}

function createCard(property) {
  const wrapper = document.createElement("div");
  wrapper.innerHTML = cardHTML(property).trim();
  return wrapper.firstElementChild;
}

function updateCard(card, property) {
  card.classList.toggle("is-new", property.id === highlightId);
  const heart = card.querySelector("[data-save]");
  const saved = state.saved.includes(property.id);
  heart.classList.toggle("is-saved", saved);
  heart.setAttribute("aria-pressed", String(saved));
  heart.setAttribute("aria-label", `${saved ? "Remove" : "Save"} ${property.title}`);

  const compareBtn = card.querySelector("[data-compare]");
  if (compareBtn) {
    const compared = state.compare.includes(property.id);
    compareBtn.classList.toggle("is-compared", compared);
    compareBtn.setAttribute("aria-pressed", String(compared));
    compareBtn.setAttribute("aria-label", `${compared ? "Remove from comparison:" : "Compare"} ${property.title}`);
    compareBtn.setAttribute("title", compared ? "Remove from comparison" : "Compare property");
  }
}

function emptyHTML() {
  return `
    <div class="empty">
      <h3>No homes match these filters</h3>
      <p>Try another city, a higher budget, or clear the filters to see every listing.</p>
      <button type="button" class="btn btn-primary" data-clear="all">Clear filters</button>
    </div>
  `;
}

function renderAmenityFilters() {
  const container = document.getElementById("amenity-filters");
  if (!container) return;
  if (!container.children.length) {
    container.innerHTML = AMENITY_OPTIONS.map((amenity) => {
      const active = state.amenities.includes(amenity);
      return `<button type="button" class="pill${active ? " is-active" : ""}" data-amenity="${escapeHtml(amenity)}" aria-pressed="${active}">${escapeHtml(amenity)}</button>`;
    }).join("");
    return;
  }
  container.querySelectorAll("[data-amenity]").forEach((button) => {
    const active = state.amenities.includes(button.dataset.amenity);
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function renderFormAmenities(selected = []) {
  const container = document.getElementById("form-amenities");
  if (!container) return;
  const set = new Set(selected);
  container.innerHTML = AMENITY_OPTIONS.map((amenity) => `
    <label class="amenity-check">
      <input type="checkbox" name="amenities" value="${escapeHtml(amenity)}"${set.has(amenity) ? " checked" : ""}>
      <span>${escapeHtml(amenity)}</span>
    </label>
  `).join("");
}

function renderNeighborhoodCounts() {
  document.querySelectorAll("[data-place-count]").forEach((el) => {
    const keyword = (el.dataset.placeCount || "").toLowerCase();
    const count = properties.filter((property) => matchesSearchText(property, keyword)).length;
    el.textContent = `${count} ${count === 1 ? "home" : "homes"}`;
  });
}

const MAX_SLIDER_ITEMS = 6;
const SLIDER_TRANSITION_MS = 380;

const homeSliders = {
  featured: { offset: 0, timer: null, paused: false, animating: false, initialized: false, finish: null },
  newest: { offset: 0, timer: null, paused: false, animating: false, initialized: false, finish: null }
};

function getSliderVisibleCount() {
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 960) return 2;
  return 3;
}

function getSliderProperties(key) {
  if (key === "featured") {
    return properties
      .map((property, index) => ({ property, index }))
      .filter(({ property }) => Boolean(property.featured))
      .sort((a, b) => (b.property.addedAt || 0) - (a.property.addedAt || 0) || a.index - b.index)
      .slice(0, MAX_SLIDER_ITEMS)
      .map(({ property }) => property);
  }
  const nonFeatured = properties
    .map((property, index) => ({ property, index }))
    .filter(({ property }) => !property.featured)
    .sort((a, b) =>
      (b.property.yearBuilt || 0) - (a.property.yearBuilt || 0) ||
      (b.property.addedAt || 0) - (a.property.addedAt || 0) ||
      a.index - b.index
    );
  const pool = nonFeatured.length
    ? nonFeatured
    : properties
        .map((property, index) => ({ property, index }))
        .sort((a, b) =>
          (b.property.yearBuilt || 0) - (a.property.yearBuilt || 0) ||
          (b.property.addedAt || 0) - (a.property.addedAt || 0) ||
          a.index - b.index
        );
  return pool.slice(0, MAX_SLIDER_ITEMS).map(({ property }) => property);
}

function updateSliderDots(key, list, offset) {
  const dotsWrap = document.getElementById(`${key}-dots`);
  if (!dotsWrap) return;
  dotsWrap.innerHTML = list.map((_, idx) =>
    `<button type="button" class="slider-dot${idx === offset ? " is-active" : ""}" data-slider-dot="${key}:${idx}" aria-label="Show ${key} property ${idx + 1}"></button>`
  ).join("");
}

function renderHomeSlider(key) {
  const track = document.getElementById(`${key}-track`);
  if (!track) return;
  const list = getSliderProperties(key);
  const section = document.getElementById(`${key}-section`);
  if (!list.length) {
    if (section) section.hidden = true;
    return;
  }
  if (section) section.hidden = false;

  const sliderState = homeSliders[key];
  if (sliderState.animating && typeof sliderState.finish === "function") {
    sliderState.finish();
  }
  const len = list.length;
  sliderState.offset = ((sliderState.offset % len) + len) % len;
  sliderState.animating = false;
  const count = Math.min(getSliderVisibleCount(), len);

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i += 1) {
    const property = list[(sliderState.offset + i) % len];
    const card = createCard(property);
    card.style.setProperty("--slide-i", String(i));
    fragment.appendChild(card);
  }

  track.style.transition = "none";
  track.style.transform = "translateX(0)";
  track.classList.toggle("is-initial", !sliderState.initialized);
  sliderState.initialized = true;
  track.replaceChildren(fragment);

  updateSliderDots(key, list, sliderState.offset);
  preloadSliderImages(list);

  const disableNav = len <= count;
  document.querySelectorAll(`[data-slider-prev="${key}"], [data-slider-next="${key}"]`).forEach((btn) => {
    btn.disabled = disableNav;
  });
}

function stepHomeSlider(key, delta) {
  const track = document.getElementById(`${key}-track`);
  const list = getSliderProperties(key);
  const visibleCount = getSliderVisibleCount();
  if (!track || list.length <= visibleCount) return;

  const sliderState = homeSliders[key];
  if (sliderState.animating && typeof sliderState.finish === "function") {
    sliderState.finish();
  }

  const len = list.length;
  const step = delta >= 0 ? 1 : -1;
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !track.firstElementChild) {
    sliderState.offset = (sliderState.offset + step + len) % len;
    renderHomeSlider(key);
    restartHomeSliderAuto(key);
    return;
  }

  const gap = parseFloat(window.getComputedStyle(track).columnGap || window.getComputedStyle(track).gap || "20") || 20;
  const cardWidth = track.firstElementChild.getBoundingClientRect().width;
  const shiftPx = cardWidth + gap;
  if (!shiftPx) return;

  sliderState.animating = true;
  track.classList.remove("is-initial");

  const nextOffset = (sliderState.offset + step + len) % len;
  updateSliderDots(key, list, nextOffset);

  if (step === 1) {
    const incoming = list[(sliderState.offset + visibleCount) % len];
    const incomingCard = createCard(incoming);
    track.appendChild(incomingCard);
    track.style.transition = "none";
    track.style.transform = "translateX(0)";
    void track.offsetWidth;
    track.style.transition = `transform ${SLIDER_TRANSITION_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`;
    track.style.transform = `translateX(-${shiftPx}px)`;
  } else {
    const incoming = list[(sliderState.offset - 1 + len) % len];
    const incomingCard = createCard(incoming);
    track.prepend(incomingCard);
    track.style.transition = "none";
    track.style.transform = `translateX(-${shiftPx}px)`;
    void track.offsetWidth;
    track.style.transition = `transform ${SLIDER_TRANSITION_MS}ms cubic-bezier(0.16, 1, 0.3, 1)`;
    track.style.transform = "translateX(0)";
  }

  let finished = false;
  let fallbackTimer = 0;
  const finish = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(fallbackTimer);
    track.removeEventListener("transitionend", onEnd);
    sliderState.finish = null;
    sliderState.offset = nextOffset;
    track.style.transition = "none";
    track.style.transform = "translateX(0)";
    if (step === 1 && track.firstElementChild) {
      track.firstElementChild.remove();
    } else if (step === -1 && track.lastElementChild) {
      track.lastElementChild.remove();
    }
    sliderState.animating = false;
  };

  const onEnd = (event) => {
    if (event.target === track && event.propertyName === "transform") {
      finish();
    }
  };

  sliderState.finish = finish;
  track.addEventListener("transitionend", onEnd);
  fallbackTimer = window.setTimeout(finish, SLIDER_TRANSITION_MS + 60);
  restartHomeSliderAuto(key);
}

function goToHomeSlider(key, index) {
  const list = getSliderProperties(key);
  if (!list.length) return;
  const sliderState = homeSliders[key];
  if (sliderState.animating && typeof sliderState.finish === "function") {
    sliderState.finish();
  }
  const target = ((index % list.length) + list.length) % list.length;
  if (target === sliderState.offset) return;
  const forwardDist = (target - sliderState.offset + list.length) % list.length;
  const backwardDist = (sliderState.offset - target + list.length) % list.length;
  if (forwardDist === 1) {
    stepHomeSlider(key, 1);
    return;
  }
  if (backwardDist === 1) {
    stepHomeSlider(key, -1);
    return;
  }
  sliderState.offset = target;
  renderHomeSlider(key);
  restartHomeSliderAuto(key);
}

function restartHomeSliderAuto(key) {
  const sliderState = homeSliders[key];
  if (sliderState.timer) {
    window.clearInterval(sliderState.timer);
    sliderState.timer = null;
  }
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;
  const track = document.getElementById(`${key}-track`);
  if (!track) return;
  sliderState.timer = window.setInterval(() => {
    if (sliderState.paused || sliderState.animating || document.hidden || document.body.classList.contains("is-locked")) return;
    stepHomeSlider(key, 1);
  }, 5500);
}

function renderHomeSliders() {
  if (document.getElementById("featured-track")) {
    renderHomeSlider("featured");
    if (!homeSliders.featured.timer) restartHomeSliderAuto("featured");
  }
  if (document.getElementById("newest-track")) {
    renderHomeSlider("newest");
    if (!homeSliders.newest.timer) restartHomeSliderAuto("newest");
  }
}

function renderListings() {
  renderHomeSliders();
  renderNeighborhoodCounts();

  const grid = document.getElementById("grid");
  if (!grid) return;

  const visible = getVisible();
  const isAllListingsPage = document.body.classList.contains("all-listings-page");
  const displayList = !isAllListingsPage && !isFiltered() ? visible.slice(0, 9) : visible;
  const headingEl = document.getElementById("listings-heading");
  if (headingEl) headingEl.textContent = headingText();
  const noun = visible.length === 1 ? "home" : "homes";
  const countEl = document.getElementById("results-count");
  if (countEl) {
    countEl.textContent = visible.length
      ? (displayList.length < visible.length
        ? `Showing ${displayList.length} of ${visible.length} ${noun}`
        : `Showing ${visible.length} ${noun}`)
      : "No matching homes";
  }
  const sortHint = document.getElementById("sort-hint");
  if (sortHint) sortHint.hidden = state.sort !== "price-asc" && state.sort !== "price-desc";
  const clearBtn = document.querySelector("[data-clear='all']");
  if (clearBtn) clearBtn.disabled = !isFiltered();

  const viewAllWrap = document.getElementById("view-all-wrap");
  if (viewAllWrap) {
    viewAllWrap.hidden = !visible.length;
  }

  const chips = [];
  if (state.featuredOnly) chips.push(["featured", "Featured"]);
  if (state.listingType !== "all") chips.push(["listingType", state.listingType === "sale" ? "Buy" : "Rent"]);
  if (state.propertyType !== "all") chips.push(["propertyType", TYPE_LABELS[state.propertyType] || state.propertyType]);
  if (state.minPrice !== "") chips.push(["minPrice", `Min ${money(state.minPrice)}`]);
  if (state.maxPrice !== "") chips.push(["maxPrice", `Max ${money(state.maxPrice)}`]);
  if (state.beds) chips.push(["beds", `${state.beds}+ beds`]);
  if (state.baths) chips.push(["baths", `${state.baths}+ baths`]);
  state.amenities.forEach((amenity) => chips.push([`amenity:${amenity}`, amenity]));
  if (state.keyword.trim()) chips.push(["keyword", state.keyword.trim()]);

  const chipsEl = document.getElementById("filter-chips");
  if (chipsEl) {
    chipsEl.innerHTML = chips.map(([key, label]) =>
      `<button type="button" class="chip" data-chip="${escapeHtml(key)}">${escapeHtml(label)} <span aria-hidden="true">×</span></button>`
    ).join("");
  }

  document.querySelectorAll("#bed-filters [data-beds]").forEach((button) => {
    const active = Number(button.dataset.beds) === state.beds;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll("#bath-filters [data-baths]").forEach((button) => {
    const active = Number(button.dataset.baths) === state.baths;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  renderAmenityFilters();

  if (!visible.length) {
    grid.innerHTML = emptyHTML();
    return;
  }

  const existing = new Map(
    [...grid.querySelectorAll(".card[data-id]")].map((card) => [card.dataset.id, card])
  );
  const fragment = document.createDocumentFragment();
  displayList.forEach((property, index) => {
    const card = existing.get(property.id) || createCard(property);
    if (existing.has(property.id)) updateCard(card, property);
    card.style.setProperty("--card-i", String(Math.min(index, 12)));
    fragment.appendChild(card);
  });
  grid.replaceChildren(fragment);
}

function savedHTML(property) {
  return `
    <li class="saved-item">
      <button type="button" class="saved-open" data-open="${escapeHtml(property.id)}">
        <img src="${escapeHtml(property.images[0])}" alt="">
        <span>
          <strong>${escapeHtml(property.title)}</strong>
          <em>${formatPrice(property)}</em>
          <small>${escapeHtml(fullAddress(property))}</small>
        </span>
      </button>
      <button type="button" class="text-btn" data-save="${escapeHtml(property.id)}" aria-label="Remove ${escapeHtml(property.title)} from saved homes">Remove</button>
    </li>
  `;
}

function tourHTML(tour) {
  const exists = Boolean(getById(tour.propertyId));
  return `
    <li class="tour-item">
      <div class="tour-item-head">
        <div>
          ${exists
            ? `<button type="button" class="text-btn" data-open="${escapeHtml(tour.propertyId)}">${escapeHtml(tour.propertyTitle)}</button>`
            : `<strong>${escapeHtml(tour.propertyTitle)}</strong>`}
          <span class="tour-meta">${escapeHtml(tour.prettyDate)} · ${escapeHtml(tour.name)} (${escapeHtml(tour.email)})</span>
        </div>
        <button type="button" class="text-btn text-btn-danger" data-cancel-tour="${escapeHtml(tour.id)}" aria-label="Cancel tour for ${escapeHtml(tour.propertyTitle)}">Cancel</button>
      </div>
      ${tour.message ? `<p class="tour-note">“${escapeHtml(tour.message)}”</p>` : ""}
    </li>
  `;
}

function offerHTML(offer) {
  const exists = Boolean(getById(offer.propertyId));
  const amountLabel = offer.status === "rent" ? `${money(offer.amount)}/mo` : money(offer.amount);
  return `
    <li class="tour-item">
      <div class="tour-item-head">
        <div>
          ${exists
            ? `<button type="button" class="text-btn" data-open="${escapeHtml(offer.propertyId)}">${escapeHtml(offer.propertyTitle)}</button>`
            : `<strong>${escapeHtml(offer.propertyTitle)}</strong>`}
          <span class="tour-meta">${escapeHtml(amountLabel)} · ${escapeHtml(offer.method)}</span>
        </div>
      </div>
      ${offer.notes ? `<p class="tour-note">“${escapeHtml(offer.notes)}”</p>` : ""}
    </li>
  `;
}

function renderSaved() {
  const items = state.saved.map(getById).filter(Boolean);
  document.querySelectorAll("[data-saved-count]").forEach((element) => {
    element.textContent = String(items.length);
  });
  document.getElementById("saved-empty").hidden = items.length > 0;
  document.getElementById("saved-list").innerHTML = items.map(savedHTML).join("");
}

function renderTours() {
  document.querySelectorAll("[data-tours-count]").forEach((element) => {
    element.textContent = String(state.tours.length);
  });
  document.getElementById("tours-empty").hidden = state.tours.length > 0;
  document.getElementById("tours-list").innerHTML = state.tours.map(tourHTML).join("");
}

function renderOffers() {
  document.querySelectorAll("[data-offers-count]").forEach((element) => {
    element.textContent = String(state.offers.length);
  });
  const emptyEl = document.getElementById("offers-empty");
  const listEl = document.getElementById("offers-list");
  if (emptyEl) {
    emptyEl.hidden = state.offers.length > 0;
    emptyEl.textContent = getSession()
      ? "Purchase offers and rental applications you submit will show up here."
      : "Sign in and submit an offer or rental application to see it here.";
  }
  if (listEl) listEl.innerHTML = state.offers.map(offerHTML).join("");
}

function setDrawerTab(tab) {
  drawerTab = ["tours", "offers"].includes(tab) ? tab : "saved";
  document.querySelectorAll("[data-drawer-tab]").forEach((btn) => {
    const active = btn.dataset.drawerTab === drawerTab;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  const savedPane = document.getElementById("pane-saved");
  const toursPane = document.getElementById("pane-tours");
  const offersPane = document.getElementById("pane-offers");
  if (savedPane) savedPane.hidden = drawerTab !== "saved";
  if (toursPane) toursPane.hidden = drawerTab !== "tours";
  if (offersPane) offersPane.hidden = drawerTab !== "offers";
}

function renderNavState() {
  const current = {
    sale: state.listingType === "sale" && !state.featuredOnly,
    rent: state.listingType === "rent" && !state.featuredOnly,
    featured: state.featuredOnly
  };
  document.querySelectorAll(".nav-links [data-preset]").forEach((link) => {
    if (current[link.dataset.preset]) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function refresh() {
  renderListings();
  renderNavState();
  syncUrlParams();
}

function updateModalHeart() {
  const button = document.getElementById("details-heart");
  if (!button || !activeId) return;
  const saved = state.saved.includes(activeId);
  button.classList.toggle("is-saved", saved);
  button.setAttribute("aria-pressed", String(saved));
  const property = getById(activeId);
  button.setAttribute("aria-label", `${saved ? "Remove" : "Save"} ${property ? property.title : "home"}`);
}

function updateModalCompare() {
  const button = document.getElementById("details-compare");
  if (!button || !activeId) return;
  const compared = state.compare.includes(activeId);
  button.classList.toggle("is-compared", compared);
  button.setAttribute("aria-pressed", String(compared));
  const property = getById(activeId);
  button.setAttribute("aria-label", `${compared ? "Remove from comparison:" : "Compare"} ${property ? property.title : "home"}`);
}

function toggleSave(id) {
  const index = state.saved.indexOf(id);
  if (index >= 0) state.saved.splice(index, 1);
  else state.saved.unshift(id);
  if (getSession() && serverOnline) {
    apiRequest("/api/saved", {
      method: "PUT",
      body: JSON.stringify({ saved: state.saved })
    }).catch(() => {});
  } else {
    writeStorage(STORAGE_KEYS.saved, state.saved);
  }
  refresh();
  renderSaved();
  updateModalHeart();
}

function renderCompareBar() {
  const items = state.compare.map(getById).filter(Boolean);
  const bar = document.getElementById("compare-bar");
  const hasCompare = items.length > 0;
  bar.hidden = !hasCompare;
  document.body.classList.toggle("has-compare", hasCompare);
  document.getElementById("compare-count").textContent = String(items.length);
  document.getElementById("compare-thumbs").innerHTML = items.map((property) => `
    <span class="compare-pill">
      <img src="${escapeHtml(property.images[0])}" alt="">
      <span>${escapeHtml(property.title)}</span>
      <button type="button" data-compare-remove="${escapeHtml(property.id)}" aria-label="Remove ${escapeHtml(property.title)} from comparison">×</button>
    </span>
  `).join("");
  const openBtn = document.getElementById("open-compare");
  if (openBtn) openBtn.disabled = items.length < 2;
}

function toggleCompare(id) {
  const index = state.compare.indexOf(id);
  if (index >= 0) {
    state.compare.splice(index, 1);
  } else {
    if (state.compare.length >= 3) {
      showToast("You can compare up to 3 properties at a time.");
      return;
    }
    state.compare.push(id);
  }
  writeStorage(STORAGE_KEYS.compare, state.compare);
  refresh();
  renderCompareBar();
  updateModalCompare();
}

function clearCompare() {
  state.compare = [];
  writeStorage(STORAGE_KEYS.compare, state.compare);
  refresh();
  renderCompareBar();
  updateModalCompare();
  if (overlays.compare?.classList.contains("is-open")) closeOverlay("compare");
}

function openCompare() {
  const items = state.compare.map(getById).filter(Boolean);
  if (items.length < 2) {
    showToast("Select at least 2 properties to compare.");
    return;
  }
  const wrap = document.getElementById("compare-table-wrap");
  const rows = [
    ["Price", (p) => `<strong>${escapeHtml(formatPrice(p))}</strong>`],
    ["Est. Mortgage (20% down, 30y)", (p) => {
      const basis = purchaseBasis(p);
      const monthly = mortgagePayment(basis * 0.8, 30, SETTINGS.interestRate);
      return `${money(monthly)}/mo${p.status === "rent" ? " (if purchased)" : ""}`;
    }],
    ["Listing type", (p) => escapeHtml(STATUS_LABELS[p.status] || p.status)],
    ["Property type", (p) => escapeHtml(TYPE_LABELS[p.type] || p.type)],
    ["Location", (p) => escapeHtml(fullAddress(p))],
    ["Bedrooms", (p) => escapeHtml(formatNumber(p.beds))],
    ["Bathrooms", (p) => escapeHtml(formatNumber(p.baths))],
    ["Size", (p) => `${Number(p.sqft).toLocaleString("en-US")} Sq. Ft.`],
    ["Price / Sq. Ft.", (p) => p.sqft ? `${money(p.price / p.sqft)}${p.status === "rent" ? "/mo" : ""}` : "—"],
    ["Year built", (p) => escapeHtml(p.yearBuilt || "—")],
    ["Parking", (p) => escapeHtml(p.parking || "—")],
    ["Amenities", (p) => escapeHtml((p.amenities || []).join(", ") || "—")]
  ];

  wrap.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th scope="col">Feature</th>
          ${items.map((p) => `
            <th scope="col">
              <div class="compare-head-card">
                <img src="${escapeHtml(p.images[0])}" alt="${escapeHtml(p.title)}">
                <strong>${escapeHtml(p.title)}</strong>
                <div class="compare-head-actions">
                  <button type="button" class="text-btn" data-open="${escapeHtml(p.id)}">View details</button>
                  <button type="button" class="text-btn text-btn-danger" data-compare-remove="${escapeHtml(p.id)}">Remove</button>
                </div>
              </div>
            </th>
          `).join("")}
        </tr>
      </thead>
      <tbody>
        ${rows.map(([label, renderCell]) => `
          <tr>
            <th scope="row">${escapeHtml(label)}</th>
            ${items.map((p) => `<td>${renderCell(p)}</td>`).join("")}
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
  openOverlay("compare");
}

function clearFilters() {
  state.keyword = "";
  state.listingType = "all";
  state.propertyType = "all";
  state.minPrice = "";
  state.maxPrice = "";
  state.beds = 0;
  state.baths = 0;
  state.amenities = [];
  state.sort = "featured";
  state.featuredOnly = false;
  syncControls();
  refresh();
}

function setListingType(type) {
  if (!document.getElementById("grid")) {
    window.location.href = `listings.html?listing=${encodeURIComponent(type)}`;
    return;
  }
  state.listingType = type;
  state.featuredOnly = false;
  syncControls();
  refresh();
  scrollToId("listings");
  closeMobileNav();
}

function setFeatured() {
  if (!document.getElementById("grid")) {
    window.location.href = "listings.html?featured=1";
    return;
  }
  state.featuredOnly = true;
  state.sort = "featured";
  syncControls();
  refresh();
  scrollToId("listings");
  closeMobileNav();
}

function searchKeyword(word) {
  if (!document.getElementById("grid")) {
    window.location.href = `listings.html?q=${encodeURIComponent(word)}`;
    return;
  }
  state.keyword = word;
  state.listingType = "all";
  state.propertyType = "all";
  state.minPrice = "";
  state.maxPrice = "";
  state.beds = 0;
  state.baths = 0;
  state.amenities = [];
  state.sort = "featured";
  state.featuredOnly = false;
  syncControls();
  refresh();
  scrollToId("listings");
  closeMobileNav();
}

function closeMobileNav() {
  document.getElementById("top").classList.remove("is-menu-open");
  document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
  document.getElementById("menu-toggle").setAttribute("aria-label", "Open menu");
}

function syncLock() {
  const locked = Object.values(overlays).some((overlay) => overlay.classList.contains("is-open"));
  document.body.classList.toggle("is-locked", locked);
}

function openOverlay(name) {
  const overlay = overlays[name];
  if (!overlay.classList.contains("is-open")) lastFocus = document.activeElement;
  overlay.classList.add("is-open");
  overlay.removeAttribute("inert");
  syncLock();
  closeMobileNav();
  const focusTarget = overlay.querySelector("[data-initial-focus], [data-close]");
  focusTarget?.focus({ preventScroll: true });
}

function closeOverlay(name) {
  const overlay = overlays[name];
  if (!overlay.classList.contains("is-open")) return;
  overlay.classList.remove("is-open");
  overlay.setAttribute("inert", "");
  syncLock();
  if (lastFocus && typeof lastFocus.focus === "function") {
    lastFocus.focus({ preventScroll: true });
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-on");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-on"), 3400);
}

function renderGallery() {
  const property = getById(activeId);
  if (!property) return;
  const main = document.getElementById("gallery-main");
  if (!main) return;
  main.src = property.images[galleryIndex];
  main.alt = `${property.title}, photo ${galleryIndex + 1} of ${property.images.length}`;
  const count = document.getElementById("gallery-count");
  if (count) count.textContent = `${galleryIndex + 1} / ${property.images.length}`;
  document.querySelectorAll("#details-panel .thumb").forEach((button, index) => {
    const active = index === galleryIndex;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function stepGallery(direction) {
  const property = getById(activeId);
  if (!property || property.images.length < 2) return;
  galleryIndex = (galleryIndex + direction + property.images.length) % property.images.length;
  renderGallery();
}

function updateEstimator() {
  const property = getById(activeId);
  if (!property || !document.getElementById("estimate-value")) return;
  const basis = purchaseBasis(property);
  const down = basis * (downPayment / 100);
  const principal = Math.max(basis - down, 0);
  const monthly = mortgagePayment(principal, loanYears, SETTINGS.interestRate);
  document.getElementById("estimate-value").textContent = money(monthly);
  document.getElementById("down-label").textContent = `${downPayment}%`;
  document.getElementById("term-label").textContent = `${loanYears} years`;
  document.getElementById("down-dollars").textContent = money(down);
  document.getElementById("loan-amount").textContent = money(principal);
  document.getElementById("basis-amount").textContent = money(basis);
  document.getElementById("basis-label").textContent = property.status === "sale" ? "List price" : "Illustrative price";
  const note = document.getElementById("estimate-note");
  if (property.status === "rent") {
    note.textContent = `Listed rent is ${formatPrice(property)}. The payment above is a mortgage if this home were purchased at ${money(basis)}, at a ${rateLabel()} fixed rate. Taxes, insurance, and HOA fees are not included.`;
  } else {
    note.textContent = `Based on the ${money(property.price)} list price at a ${rateLabel()} fixed rate. Taxes, insurance, and HOA fees are not included.`;
  }
  document.getElementById("down-range")?.setAttribute("aria-valuetext", `${downPayment} percent`);
  document.getElementById("term-range")?.setAttribute("aria-valuetext", `${loanYears} years`);
}

function detailsHTML(property) {
  const saved = state.saved.includes(property.id);
  const compared = state.compare.includes(property.id);
  const featured = property.featured ? '<span class="badge badge-featured">Featured</span>' : "";
  const customBadge = property.isCustom ? '<span class="badge badge-custom">Community listing</span>' : "";
  const thumbs = property.images.map((src, index) => `
    <button type="button" class="thumb${index === galleryIndex ? " is-active" : ""}" data-thumb="${index}" aria-label="Show photo ${index + 1}" aria-pressed="${index === galleryIndex}">
      <img src="${escapeHtml(src)}" alt="">
    </button>
  `).join("");
  const nav = property.images.length > 1 ? `
    <button type="button" class="gallery-nav prev" data-gallery="-1" aria-label="Previous photo">‹</button>
    <button type="button" class="gallery-nav next" data-gallery="1" aria-label="Next photo">›</button>
  ` : "";
  const facts = [
    ["Type", TYPE_LABELS[property.type] || property.type],
    ["Status", STATUS_LABELS[property.status] || property.status],
    ["Year built", property.yearBuilt || "—"],
    ["Parking", property.parking || "—"],
    ["Size", `${Number(property.sqft).toLocaleString("en-US")} Sq. Ft.`],
    ["Beds / baths", `${formatNumber(property.beds)} / ${formatNumber(property.baths)}`]
  ];
  const manageControls = property.isCustom && property.canManage !== false ? `
    <div class="details-manage">
      <button type="button" class="btn btn-ghost" data-edit="${escapeHtml(property.id)}">Edit listing</button>
      <button type="button" class="btn btn-ghost text-btn-danger" data-delete="${escapeHtml(property.id)}">Delete listing</button>
    </div>
  ` : "";
  return `
    <div class="details-layout">
      <div class="gallery">
        <div class="gallery-frame">
          <img id="gallery-main" src="${escapeHtml(property.images[galleryIndex])}" alt="${escapeHtml(property.title)}, photo 1 of ${property.images.length}">
          ${nav}
          <span id="gallery-count" class="gallery-count">1 / ${property.images.length}</span>
        </div>
        <div class="thumbs">${thumbs}</div>
      </div>
      <div class="details-body">
        <div class="kicker">
          <div class="badges">
            <span class="badge badge-${property.status}">${STATUS_LABELS[property.status]}</span>
            ${featured}
            ${customBadge}
          </div>
          <div class="details-actions">
            <button type="button" class="compare-btn${compared ? " is-compared" : ""}" id="details-compare" data-compare="${escapeHtml(property.id)}" aria-pressed="${compared}" aria-label="${compared ? "Remove from comparison:" : "Compare"} ${escapeHtml(property.title)}" title="${compared ? "Remove from comparison" : "Compare property"}">
              ${ICONS.compare}
            </button>
            <button type="button" class="heart${saved ? " is-saved" : ""}" id="details-heart" data-save="${escapeHtml(property.id)}" aria-pressed="${saved}" aria-label="${saved ? "Remove" : "Save"} ${escapeHtml(property.title)}">
              ${ICONS.heart}
            </button>
          </div>
        </div>
        <h2 id="details-title">${escapeHtml(property.title)}</h2>
        <p class="details-address">${escapeHtml(fullAddress(property))}</p>
        <p class="details-price">${formatPrice(property)}</p>
        <div class="details-buy-box">
          <button type="button" class="btn btn-primary details-buy-btn" data-buy="${escapeHtml(property.id)}">
            ${property.status === "rent" ? "Apply to Rent" : "Buy this Property"}
          </button>
        </div>
        ${manageControls}
        <div class="stats">
          <span>${ICONS.bed}<span>${plural(property.beds, "Bed")}</span></span>
          <span>${ICONS.bath}<span>${plural(property.baths, "Bath")}</span></span>
          <span>${ICONS.area}<span>${Number(property.sqft).toLocaleString("en-US")} Sq. Ft.</span></span>
        </div>
        <h3>Description</h3>
        <p class="description">${escapeHtml(property.description).replace(/\n/g, "<br>")}</p>
        <h3>Key facts</h3>
        <dl class="breakdown">
          ${facts.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}
        </dl>
        <h3>Amenities</h3>
        <ul class="amenities">
          ${(property.amenities || []).map((item) => `<li><span class="amenity-icon">${ICONS.check}</span><span>${escapeHtml(item)}</span></li>`).join("")}
        </ul>
        <section class="estimator" aria-labelledby="estimator-title">
          <h3 id="estimator-title">Mortgage / Monthly Cost Estimator</h3>
          <p class="fine">Principal and interest at ${rateLabel()} fixed.</p>
          <p class="fine" id="estimate-caption">Estimated monthly payment</p>
          <p class="estimate-value" id="estimate-value" aria-live="polite">${money(0)}</p>
          <p class="fine" id="estimate-note"></p>
          <label class="range-field">
            <span class="range-name">Down Payment (%) <span id="down-label">${downPayment}%</span></span>
            <input id="down-range" name="downPayment" type="range" min="0" max="50" step="1" value="${downPayment}">
            <span class="range-scale"><span>0%</span><span>50%</span></span>
          </label>
          <label class="range-field">
            <span class="range-name">Loan Term (15 or 30 years) <span id="term-label">${loanYears} years</span></span>
            <input id="term-range" name="loanYears" type="range" min="15" max="30" step="15" value="${loanYears}">
            <span class="range-scale"><span>15 years</span><span>30 years</span></span>
          </label>
          <dl class="breakdown">
            <div><dt id="basis-label">List price</dt><dd id="basis-amount"></dd></div>
            <div><dt>Down payment</dt><dd id="down-dollars"></dd></div>
            <div><dt>Loan amount</dt><dd id="loan-amount"></dd></div>
            <div><dt>Rate</dt><dd>${rateLabel()} fixed</dd></div>
          </dl>
        </section>
        <section class="tour-box" aria-labelledby="tour-title">
          <div class="tour-head">
            <h3 id="tour-title">Schedule a Tour</h3>
            <p class="fine">Pick a preferred date and our advisor will confirm your visit.</p>
          </div>
          <form id="tour-form" class="form-grid tour-form">
            <label>Name
              <input name="name" required autocomplete="name" maxlength="80" placeholder="Your full name">
            </label>
            <label>Email
              <input name="email" type="email" required autocomplete="email" maxlength="120" placeholder="you@email.com">
            </label>
            <label class="full">Preferred Date
              <input name="date" type="date" required>
            </label>
            <label class="full">Message (optional)
              <textarea name="message" rows="3" maxlength="400" placeholder="Morning visits work best."></textarea>
            </label>
            <div class="form-actions full">
              <button class="btn btn-primary tour-submit" type="submit">Request tour</button>
            </div>
          </form>
          <div id="tour-success" class="form-success" hidden></div>
        </section>
      </div>
    </div>
  `;
}

function renderTourConfirmation(tour) {
  const form = document.getElementById("tour-form");
  const success = document.getElementById("tour-success");
  if (!form || !success) return;
  form.hidden = true;
  success.hidden = false;
  success.innerHTML = `
    <h3>Tour requested</h3>
    <p>Thanks, ${escapeHtml(tour.name)}. A confirmation for ${escapeHtml(tour.prettyDate)} will go to ${escapeHtml(tour.email)}.</p>
    ${tour.message ? `<p>Note received: “${escapeHtml(tour.message)}”</p>` : ""}
    <button type="button" class="btn btn-ghost" id="tour-reset">Request another time</button>
  `;
}

function openDetails(id) {
  const property = getById(id);
  if (!property) return;
  activeId = id;
  galleryIndex = 0;
  downPayment = 20;
  loanYears = 30;
  document.getElementById("details-panel").innerHTML = detailsHTML(property);
  const dateInput = document.querySelector('#tour-form input[name="date"]');
  if (dateInput) dateInput.min = todayISO();
  const session = getSession();
  if (session) {
    const nameInput = document.querySelector('#tour-form input[name="name"]');
    const emailInput = document.querySelector('#tour-form input[name="email"]');
    if (nameInput && !nameInput.value) nameInput.value = session.name || "";
    if (emailInput && !emailInput.value) emailInput.value = session.email || "";
  }
  const existingTour = state.tours.find((tour) => tour.propertyId === id);
  if (existingTour) renderTourConfirmation(existingTour);
  updateEstimator();
  openOverlay("details");
}

let buyPropertyId = null;

function openAuthPrompt(property) {
  const isRent = property.status === "rent";
  const titleEl = document.getElementById("auth-prompt-title");
  const textEl = document.getElementById("auth-prompt-text");
  const loginLink = document.getElementById("auth-prompt-login");
  const signupLink = document.getElementById("auth-prompt-signup");

  if (titleEl) titleEl.textContent = isRent ? `Sign in to apply for ${property.title}` : `Sign in to buy ${property.title}`;
  if (textEl) {
    textEl.textContent = `Log in or create an HSYestates account to continue with ${property.title} (${formatPrice(property)}). You can close this popup to keep looking through the website.`;
  }
  const query = `property=${encodeURIComponent(property.id)}&intent=buy&title=${encodeURIComponent(property.title)}`;
  if (loginLink) loginLink.href = `auth.html?mode=login&${query}`;
  if (signupLink) signupLink.href = `auth.html?mode=signup&${query}`;
  openOverlay("authPrompt");
}

function openBuyModal(id) {
  const property = getById(id);
  const session = getSession();
  if (!property) return;
  if (!session) {
    openAuthPrompt(property);
    return;
  }

  buyPropertyId = property.id;
  const isRent = property.status === "rent";
  document.getElementById("buy-title").textContent = isRent ? "Rental Application" : "Purchase Offer";
  document.getElementById("buy-summary").textContent = `${property.title} · ${formatPrice(property)} · ${fullAddress(property)}`;

  const form = document.getElementById("buy-form");
  const success = document.getElementById("buy-success");
  form.hidden = false;
  success.hidden = true;
  form.reset();
  form.elements.name.value = session.name || "";
  form.elements.email.value = session.email || "";
  form.elements.amount.value = String(property.price);

  const amountLabel = document.getElementById("buy-amount-label");
  if (amountLabel?.firstChild) {
    amountLabel.firstChild.textContent = isRent ? "Monthly Budget (USD)\n            " : "Offer Amount (USD)\n            ";
  }

  const methodLabel = document.getElementById("buy-method-label");
  const methodSelect = form.elements.method;
  if (methodLabel?.firstChild && methodSelect) {
    methodLabel.firstChild.textContent = isRent ? "Lease Term\n            " : "Financing Type\n            ";
    methodSelect.innerHTML = isRent
      ? '<option value="12-Month Lease">12-Month Lease</option><option value="24-Month Lease">24-Month Lease</option>'
      : '<option value="Mortgage Financing">Mortgage Financing</option><option value="Cash Purchase">Cash Purchase</option><option value="Pre-approved Loan">Pre-approved Loan</option>';
  }

  document.getElementById("buy-submit-btn").textContent = isRent ? "Submit Application" : "Submit Offer";
  syncAllCustomSelects();
  openOverlay("buy");
}

async function submitOffer(form) {
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const property = getById(buyPropertyId);
  if (!property) return;
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const amount = Number(data.get("amount"));
  const method = String(data.get("method") || "");
  const notes = String(data.get("notes") || "").trim();

  const submitBtn = document.getElementById("buy-submit-btn");
  if (submitBtn) submitBtn.disabled = true;

  try {
    const result = await apiRequest("/api/offers", {
      method: "POST",
      body: JSON.stringify({ propertyId: property.id, name, email, amount, method, notes })
    });
    state.offers = [result.offer, ...state.offers];
    renderOffers();
  } catch (err) {
    if (err.status === 401) {
      closeOverlay("buy");
      openAuthPrompt(property);
      return;
    }
    showToast(err.message);
    return;
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }

  form.hidden = true;
  const success = document.getElementById("buy-success");
  success.hidden = false;
  const isRent = property.status === "rent";
  success.innerHTML = `
    <h3>${isRent ? "Application submitted" : "Offer submitted"}</h3>
    <p>Thank you, ${escapeHtml(name)}. Your ${isRent ? "rental application" : "offer"} of <strong>${money(amount)}${isRent ? "/mo" : ""}</strong> (${escapeHtml(method)}) for <strong>${escapeHtml(property.title)}</strong> has been saved to your account.</p>
    <p>Confirmation details sent to ${escapeHtml(email)}.</p>
    <button type="button" class="btn btn-primary" data-close="buy">Done</button>
  `;
  showToast(isRent ? `Application submitted for ${property.title}.` : `Offer submitted for ${property.title}.`);
}

function openLegal(which) {
  document.querySelectorAll(".legal-pane").forEach((pane) => {
    pane.hidden = pane.dataset.legalPane !== which;
  });
  const title = document.querySelector(`[data-legal-pane="${which}"] h2`);
  if (title) document.getElementById("legal-dialog").setAttribute("aria-labelledby", title.id);
  openOverlay("legal");
  title?.focus({ preventScroll: true });
}

function flashListing(id) {
  highlightId = id;
  refresh();
  document.getElementById(`listing-${id}`)?.scrollIntoView({ behavior: motion(), block: "center" });
  window.setTimeout(() => {
    highlightId = null;
    document.getElementById(`listing-${id}`)?.classList.remove("is-new");
  }, 2400);
}

function openCreateListing() {
  const form = document.getElementById("list-form");
  form.reset();
  form.elements.image.setCustomValidity("");
  form.elements.extraImages.setCustomValidity("");
  form.elements.editId.value = "";
  form.elements.yearBuilt.value = String(new Date().getFullYear());
  renderFormAmenities(["Washer/Dryer", "Workspace"]);
  document.getElementById("list-title").textContent = "List a Property";
  document.getElementById("list-subtitle").textContent = "Add a listing to the HSYestates board.";
  document.getElementById("list-submit-btn").textContent = "Add listing";
  openOverlay("list");
}

function openEditListing(id) {
  const property = getById(id);
  if (!property || !property.isCustom || property.canManage === false) return;
  const form = document.getElementById("list-form");
  form.reset();
  form.elements.image.setCustomValidity("");
  form.elements.extraImages.setCustomValidity("");
  form.elements.editId.value = property.id;
  form.elements.title.value = property.title;
  form.elements.address.value = property.address;
  form.elements.city.value = property.city;
  form.elements.region.value = property.region;
  form.elements.zip.value = property.zip;
  form.elements.status.value = property.status;
  form.elements.type.value = property.type;
  form.elements.price.value = String(property.price);
  form.elements.beds.value = String(property.beds);
  form.elements.baths.value = String(property.baths);
  form.elements.sqft.value = String(property.sqft);
  form.elements.yearBuilt.value = property.yearBuilt ? String(property.yearBuilt) : "";
  form.elements.parking.value = property.parking || "";
  const customImages = (property.images || []).filter((url) => !DEFAULT_GALLERY.includes(url));
  form.elements.image.value = customImages[0] || "";
  form.elements.extraImages.value = customImages.slice(1).join("\n");
  form.elements.description.value = property.description;
  form.elements.featured.checked = Boolean(property.featured);
  renderFormAmenities(property.amenities || []);

  document.getElementById("list-title").textContent = "Edit Property";
  document.getElementById("list-subtitle").textContent = "Update your custom listing details.";
  document.getElementById("list-submit-btn").textContent = "Save changes";
  syncAllCustomSelects();

  if (overlays.details.classList.contains("is-open")) closeOverlay("details");
  openOverlay("list");
}

async function deleteCustomListing(id) {
  const index = properties.findIndex((p) => p.id === id && p.isCustom);
  if (index < 0) return;
  if (serverOnline) {
    try {
      await apiRequest(`/api/listings/${encodeURIComponent(id)}`, { method: "DELETE" });
    } catch (err) {
      showToast(err.message);
      return;
    }
  }
  const [removed] = properties.splice(index, 1);
  if (!serverOnline) persistCustomListings();

  state.saved = state.saved.filter((item) => item !== id);
  if (!getSession() || !serverOnline) writeStorage(STORAGE_KEYS.saved, state.saved);

  state.compare = state.compare.filter((item) => item !== id);
  writeStorage(STORAGE_KEYS.compare, state.compare);

  if (activeId === id && overlays.details.classList.contains("is-open")) {
    activeId = null;
    closeOverlay("details");
  }
  refresh();
  renderSaved();
  renderTours();
  renderOffers();
  renderCompareBar();
  showToast(`${removed.title} was removed.`);
}

async function saveListing(form) {
  const imageInput = form.elements.image;
  const extraInput = form.elements.extraImages;
  imageInput.setCustomValidity("");
  extraInput.setCustomValidity("");

  if (imageInput.value.trim() && !optionalImage(imageInput.value)) {
    imageInput.setCustomValidity("Enter a full image URL starting with http:// or https://.");
  }
  const invalidExtra = String(extraInput.value || "")
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .find((line) => !optionalImage(line));
  if (invalidExtra) {
    extraInput.setCustomValidity("Each extra image URL must start with http:// or https://.");
  }
  if (!form.checkValidity()) {
    form.reportValidity();
    imageInput.setCustomValidity("");
    extraInput.setCustomValidity("");
    return;
  }

  const editId = form.elements.editId.value.trim();
  const title = form.elements.title.value.trim();
  const region = form.elements.region.value.trim();
  const status = form.elements.status.value;
  const price = Number(form.elements.price.value);
  const checkedAmenities = [...form.querySelectorAll('input[name="amenities"]:checked')].map((cb) => cb.value);
  const yearBuilt = Number(form.elements.yearBuilt.value) || new Date().getFullYear();
  const parking = form.elements.parking.value.trim() || "Ask an advisor";
  const payload = {
    title,
    status,
    type: form.elements.type.value,
    price,
    address: form.elements.address.value.trim(),
    city: form.elements.city.value.trim(),
    region: region.length && region.length <= 3 ? region.toUpperCase() : region,
    zip: form.elements.zip.value.trim(),
    beds: Number(form.elements.beds.value),
    baths: Number(form.elements.baths.value),
    sqft: Number(form.elements.sqft.value),
    featured: form.elements.featured.checked,
    yearBuilt,
    parking,
    description: form.elements.description.value.trim(),
    amenities: checkedAmenities.length ? checkedAmenities : ["Washer/Dryer"],
    images: galleryFor(imageInput.value, extraInput.value)
  };

  const existing = editId ? getById(editId) : null;
  let property;

  if (serverOnline) {
    try {
      const result = existing
        ? await apiRequest(`/api/listings/${encodeURIComponent(existing.id)}`, {
            method: "PUT",
            body: JSON.stringify(payload)
          })
        : await apiRequest("/api/listings", {
            method: "POST",
            body: JSON.stringify(payload)
          });
      property = result.property;
    } catch (err) {
      showToast(err.message);
      return;
    }
  } else {
    property = {
      id: existing ? existing.id : `custom-${Date.now()}`,
      isCustom: true,
      canManage: true,
      ...payload,
      addedAt: existing?.addedAt || Date.now()
    };
    if (status === "rent") property.estimateValue = price * 200;
  }

  if (existing) {
    const idx = properties.findIndex((p) => p.id === existing.id);
    if (idx >= 0) properties[idx] = property;
    document.getElementById(`listing-${property.id}`)?.remove();
  } else {
    properties.unshift(property);
  }
  if (!serverOnline) persistCustomListings();

  form.reset();
  form.elements.editId.value = "";
  imageInput.setCustomValidity("");
  extraInput.setCustomValidity("");

  if (!existing) {
    state.listingType = status;
    state.propertyType = "all";
    state.keyword = "";
    state.minPrice = "";
    state.maxPrice = "";
    state.beds = 0;
    state.baths = 0;
    state.amenities = [];
    state.featuredOnly = false;
    state.sort = "featured";
    syncControls();
  }
  closeOverlay("list");
  renderSaved();
  renderTours();
  renderCompareBar();
  flashListing(property.id);
  showToast(existing ? `${property.title} was updated.` : `${property.title} is now on the board.`);
}

async function submitTour(form) {
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const property = getById(activeId);
  if (!property) return;
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const date = String(data.get("date") || "");
  const message = String(data.get("message") || "").trim();
  const selected = new Date(`${date}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (Number.isNaN(selected.getTime()) || selected < today) {
    form.elements.date.setCustomValidity("Choose today or a future date.");
    form.reportValidity();
    form.elements.date.setCustomValidity("");
    return;
  }
  const prettyDate = selected.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
  let tour = {
    id: `tour-${Date.now()}`,
    propertyId: property.id,
    propertyTitle: property.title,
    name,
    email,
    date,
    prettyDate,
    message,
    createdAt: Date.now()
  };

  if (serverOnline) {
    try {
      const result = await apiRequest("/api/tours", {
        method: "POST",
        body: JSON.stringify({ propertyId: property.id, name, email, date, message })
      });
      tour = result.tour;
    } catch (err) {
      showToast(err.message);
      return;
    }
  }

  state.tours = [tour, ...state.tours.filter((t) => t.propertyId !== property.id)];
  if (!getSession() || !serverOnline) writeStorage(STORAGE_KEYS.tours, state.tours);
  renderTours();
  renderTourConfirmation(tour);
  showToast(`Tour requested for ${property.title}.`);
}

async function cancelTour(tourId) {
  const index = state.tours.findIndex((t) => t.id === tourId);
  if (index < 0) return;
  if (serverOnline) {
    try {
      await apiRequest(`/api/tours/${encodeURIComponent(tourId)}`, { method: "DELETE" });
    } catch (err) {
      showToast(err.message);
      return;
    }
  }
  const [removed] = state.tours.splice(index, 1);
  if (!getSession() || !serverOnline) writeStorage(STORAGE_KEYS.tours, state.tours);
  renderTours();
  if (activeId === removed.propertyId && overlays.details.classList.contains("is-open")) {
    const form = document.getElementById("tour-form");
    const success = document.getElementById("tour-success");
    if (form && success) {
      form.hidden = false;
      form.reset();
      const dateInput = form.querySelector('input[name="date"]');
      if (dateInput) dateInput.min = todayISO();
      success.hidden = true;
    }
  }
  showToast(`Cancelled tour for ${removed.propertyTitle}.`);
}

function trapFocus(event) {
  const openOverlayEl = Object.values(overlays).find((o) => o && o.classList.contains("is-open"));
  if (!openOverlayEl || event.key !== "Tab") return;
  const focusables = [...openOverlayEl.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )].filter((el) => el.offsetParent !== null && !el.closest("[hidden]"));
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function bindEvents() {
  document.getElementById("keyword")?.addEventListener("input", (event) => {
    state.keyword = event.target.value;
    refresh();
  });
  document.getElementById("min-price")?.addEventListener("input", (event) => {
    state.minPrice = event.target.value;
    refresh();
  });
  document.getElementById("max-price")?.addEventListener("input", (event) => {
    state.maxPrice = event.target.value;
    refresh();
  });
  document.getElementById("listing-type")?.addEventListener("change", (event) => {
    state.listingType = event.target.value;
    refresh();
  });
  document.getElementById("property-type")?.addEventListener("change", (event) => {
    state.propertyType = event.target.value;
    refresh();
  });
  document.getElementById("sort-select")?.addEventListener("change", (event) => {
    state.sort = event.target.value;
    refresh();
  });
  document.getElementById("search-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    scrollToId("listings");
  });

  ["featured", "newest"].forEach((key) => {
    const section = document.getElementById(`${key}-section`);
    if (!section) return;
    section.addEventListener("mouseenter", () => {
      homeSliders[key].paused = true;
    });
    section.addEventListener("mouseleave", () => {
      homeSliders[key].paused = false;
    });
    section.addEventListener("focusin", () => {
      homeSliders[key].paused = true;
    });
    section.addEventListener("focusout", () => {
      homeSliders[key].paused = false;
    });
  });

  let lastSliderCount = getSliderVisibleCount();
  window.addEventListener("resize", () => {
    const nextCount = getSliderVisibleCount();
    if (nextCount !== lastSliderCount) {
      lastSliderCount = nextCount;
      renderHomeSliders();
    }
  });

  document.getElementById("nav-drawer-open")?.addEventListener("click", () => {
    openOverlay("navDrawer");
  });

  document.getElementById("open-saved").addEventListener("click", () => {
    if (overlays.navDrawer?.classList.contains("is-open")) closeOverlay("navDrawer");
    setDrawerTab("saved");
    openOverlay("saved");
  });
  document.getElementById("open-list").addEventListener("click", () => {
    if (overlays.navDrawer?.classList.contains("is-open")) closeOverlay("navDrawer");
    openCreateListing();
  });
  document.getElementById("open-compare").addEventListener("click", openCompare);
  document.getElementById("compare-clear").addEventListener("click", clearCompare);
  async function handleLogout() {
    if (serverOnline) {
      try {
        await apiRequest("/api/auth/logout", { method: "POST" });
      } catch (e) {}
    }
    currentUser = null;
    state.offers = [];
    state.saved = readStorage(STORAGE_KEYS.saved, []).filter((id) => Boolean(getById(id)));
    state.tours = readStorage(STORAGE_KEYS.tours, []);
    if (serverOnline) {
      try {
        const listingsRes = await apiRequest("/api/listings", { method: "GET" });
        if (Array.isArray(listingsRes.properties)) {
          properties.splice(0, properties.length, ...listingsRes.properties);
        }
      } catch (e) {}
    }
    renderAuthHeader();
    refresh();
    renderSaved();
    renderTours();
    renderOffers();
    closeMobileNav();
    showToast("You have logged out.");
  }
  document.getElementById("nav-logout")?.addEventListener("click", handleLogout);
  document.getElementById("mobile-logout")?.addEventListener("click", handleLogout);
  document.getElementById("buy-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    submitOffer(event.currentTarget);
  });

  document.getElementById("list-form").addEventListener("submit", (event) => {
    event.preventDefault();
    saveListing(event.currentTarget);
  });
  document.getElementById("newsletter-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const email = form.elements.email.value.trim();
    if (serverOnline) {
      try {
        await apiRequest("/api/newsletter", {
          method: "POST",
          body: JSON.stringify({ email })
        });
      } catch (err) {
        showToast(err.message);
        return;
      }
    }
    form.reset();
    showToast("You're subscribed. New listings and market notes will land in your inbox.");
  });
  document.getElementById("cookie-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const analytics = Boolean(event.currentTarget.elements.analytics?.checked);
    writeStorage(STORAGE_KEYS.cookies, { analytics });
    closeOverlay("legal");
    showToast("Cookie preferences saved in this browser.");
  });

  overlays.details.addEventListener("input", (event) => {
    if (event.target.name === "downPayment") downPayment = Number(event.target.value);
    if (event.target.name === "loanYears") loanYears = Number(event.target.value);
    updateEstimator();
  });
  overlays.details.addEventListener("submit", (event) => {
    if (event.target.id !== "tour-form") return;
    event.preventDefault();
    submitTour(event.target);
  });

  document.addEventListener("click", (event) => {
    if (event.target.matches(".overlay[data-backdrop]")) {
      closeOverlay(event.target.dataset.backdrop);
      return;
    }

    const tabBtn = event.target.closest("[data-drawer-tab]");
    if (tabBtn) {
      setDrawerTab(tabBtn.dataset.drawerTab);
      return;
    }

    const sliderPrev = event.target.closest("[data-slider-prev]");
    if (sliderPrev) {
      stepHomeSlider(sliderPrev.dataset.sliderPrev, -1);
      return;
    }

    const sliderNext = event.target.closest("[data-slider-next]");
    if (sliderNext) {
      stepHomeSlider(sliderNext.dataset.sliderNext, 1);
      return;
    }

    const sliderDot = event.target.closest("[data-slider-dot]");
    if (sliderDot) {
      const [key, idx] = sliderDot.dataset.sliderDot.split(":");
      goToHomeSlider(key, Number(idx));
      return;
    }

    const bedPill = event.target.closest("#bed-filters [data-beds]");
    if (bedPill) {
      state.beds = Number(bedPill.dataset.beds);
      refresh();
      return;
    }

    const bathPill = event.target.closest("#bath-filters [data-baths]");
    if (bathPill) {
      state.baths = Number(bathPill.dataset.baths);
      refresh();
      return;
    }

    const amenityPill = event.target.closest("#amenity-filters [data-amenity]");
    if (amenityPill) {
      const value = amenityPill.dataset.amenity;
      const idx = state.amenities.indexOf(value);
      if (idx >= 0) state.amenities.splice(idx, 1);
      else state.amenities.push(value);
      refresh();
      return;
    }

    const closer = event.target.closest("[data-close]");
    if (closer) {
      closeOverlay(closer.dataset.close);
      return;
    }

    const saveButton = event.target.closest("[data-save]");
    if (saveButton) {
      toggleSave(saveButton.dataset.save);
      return;
    }

    const buyButton = event.target.closest("[data-buy]");
    if (buyButton) {
      openBuyModal(buyButton.dataset.buy);
      return;
    }

    const compareButton = event.target.closest("[data-compare]");
    if (compareButton) {
      toggleCompare(compareButton.dataset.compare);
      return;
    }

    const compareRemove = event.target.closest("[data-compare-remove]");
    if (compareRemove) {
      const id = compareRemove.dataset.compareRemove;
      state.compare = state.compare.filter((item) => item !== id);
      writeStorage(STORAGE_KEYS.compare, state.compare);
      refresh();
      renderCompareBar();
      updateModalCompare();
      if (overlays.compare.classList.contains("is-open")) {
        if (state.compare.length < 2) closeOverlay("compare");
        else openCompare();
      }
      return;
    }

    const editButton = event.target.closest("[data-edit]");
    if (editButton) {
      openEditListing(editButton.dataset.edit);
      return;
    }

    const deleteButton = event.target.closest("[data-delete]");
    if (deleteButton) {
      deleteCustomListing(deleteButton.dataset.delete);
      return;
    }

    const cancelTourBtn = event.target.closest("[data-cancel-tour]");
    if (cancelTourBtn) {
      cancelTour(cancelTourBtn.dataset.cancelTour);
      return;
    }

    const thumb = event.target.closest("[data-thumb]");
    if (thumb) {
      galleryIndex = Number(thumb.dataset.thumb);
      renderGallery();
      return;
    }

    const galleryButton = event.target.closest("[data-gallery]");
    if (galleryButton) {
      stepGallery(Number(galleryButton.dataset.gallery));
      return;
    }

    const opener = event.target.closest("[data-open]");
    if (opener) {
      if (overlays.compare.classList.contains("is-open")) closeOverlay("compare");
      if (overlays.saved.classList.contains("is-open")) closeOverlay("saved");
      openDetails(opener.dataset.open);
      return;
    }

    const chip = event.target.closest("[data-chip]");
    if (chip) {
      const key = chip.dataset.chip;
      if (key === "featured") state.featuredOnly = false;
      else if (key === "listingType") state.listingType = "all";
      else if (key === "propertyType") state.propertyType = "all";
      else if (key === "minPrice") state.minPrice = "";
      else if (key === "maxPrice") state.maxPrice = "";
      else if (key === "beds") state.beds = 0;
      else if (key === "baths") state.baths = 0;
      else if (key === "keyword") state.keyword = "";
      else if (key.startsWith("amenity:")) {
        const name = key.slice("amenity:".length);
        state.amenities = state.amenities.filter((a) => a !== name);
      }
      syncControls();
      refresh();
      return;
    }

    const clearButton = event.target.closest("[data-clear]");
    if (clearButton && !clearButton.disabled) {
      clearFilters();
      scrollToId("listings");
      return;
    }

    const preset = event.target.closest("[data-preset]");
    if (preset) {
      event.preventDefault();
      const name = preset.dataset.preset;
      if (name === "home") {
        clearFilters();
        window.scrollTo({ top: 0, behavior: motion() });
        closeMobileNav();
      } else if (name === "sale" || name === "rent") setListingType(name);
      else if (name === "featured") setFeatured();
      else if (name === "contact") {
        if (overlays.navDrawer?.classList.contains("is-open")) closeOverlay("navDrawer");
        scrollToId("contact");
        closeMobileNav();
      } else if (name === "neighborhoods") {
        scrollToId("neighborhoods");
        closeMobileNav();
      }
      return;
    }

    const place = event.target.closest("[data-keyword]");
    if (place) {
      searchKeyword(place.dataset.keyword);
      return;
    }

    const legal = event.target.closest("[data-legal]");
    if (legal) {
      event.preventDefault();
      openLegal(legal.dataset.legal);
      return;
    }

    if (event.target.closest("#tour-reset")) {
      const form = document.getElementById("tour-form");
      if (!form) return;
      form.hidden = false;
      form.reset();
      const dateInput = form.querySelector('input[name="date"]');
      if (dateInput) dateInput.min = todayISO();
      document.getElementById("tour-success").hidden = true;
    }
  });

  document.addEventListener("keydown", (event) => {
    trapFocus(event);
    if (event.key === "Escape") {
      if (document.querySelector(".custom-select.is-open")) {
        closeAllCustomSelects();
        return;
      }
      if (overlays.authPrompt?.classList.contains("is-open")) closeOverlay("authPrompt");
      else if (overlays.buy?.classList.contains("is-open")) closeOverlay("buy");
      else if (overlays.legal.classList.contains("is-open")) closeOverlay("legal");
      else if (overlays.compare.classList.contains("is-open")) closeOverlay("compare");
      else if (overlays.details.classList.contains("is-open")) closeOverlay("details");
      else if (overlays.list.classList.contains("is-open")) closeOverlay("list");
      else if (overlays.saved.classList.contains("is-open")) closeOverlay("saved");
      else if (overlays.navDrawer?.classList.contains("is-open")) closeOverlay("navDrawer");
      else closeMobileNav();
      return;
    }
    if (!overlays.details.classList.contains("is-open")) return;
    if (event.key === "ArrowRight") stepGallery(1);
    if (event.key === "ArrowLeft") stepGallery(-1);
  });

  document.addEventListener("error", (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.src = FALLBACK_IMAGE;
  }, true);

  const desktopNav = window.matchMedia("(min-width: 861px)");
  desktopNav.addEventListener("change", (event) => {
    if (event.matches) closeMobileNav();
  });
}

async function hydrateState() {
  if (serverOnline) {
    try {
      const [meRes, listingsRes] = await Promise.all([
        apiRequest("/api/auth/me", { method: "GET" }),
        apiRequest("/api/listings", { method: "GET" })
      ]);
      currentUser = meRes.user || null;
      if (Array.isArray(listingsRes.properties)) {
        properties.splice(0, properties.length, ...listingsRes.properties);
      }

      if (currentUser) {
        const [savedRes, toursRes, offersRes] = await Promise.all([
          apiRequest("/api/saved", { method: "GET" }),
          apiRequest("/api/tours", { method: "GET" }),
          apiRequest("/api/offers", { method: "GET" })
        ]);
        const validSaved = (savedRes.saved || []).filter((id) => Boolean(getById(id)));
        state.saved = validSaved;
        state.tours = Array.isArray(toursRes.tours) ? toursRes.tours : [];
        state.offers = Array.isArray(offersRes.offers) ? offersRes.offers : [];
      } else {
        const savedIds = readStorage(STORAGE_KEYS.saved, []);
        state.saved = Array.isArray(savedIds) ? savedIds.filter((id) => Boolean(getById(id))) : [];
        const tours = readStorage(STORAGE_KEYS.tours, []);
        state.tours = Array.isArray(tours) ? tours : [];
        state.offers = [];
      }
    } catch (e) {
      serverOnline = false;
    }
  }

  if (!serverOnline) {
    const savedCustom = readStorage(STORAGE_KEYS.custom, []);
    if (Array.isArray(savedCustom) && savedCustom.length) {
      savedCustom.slice().reverse().forEach((item) => {
        if (item && item.id && !getById(item.id)) {
          properties.unshift({ ...item, isCustom: true, canManage: true });
        }
      });
    }
    const savedIds = readStorage(STORAGE_KEYS.saved, []);
    state.saved = Array.isArray(savedIds) ? savedIds.filter((id) => Boolean(getById(id))) : [];
    const tours = readStorage(STORAGE_KEYS.tours, []);
    state.tours = Array.isArray(tours) ? tours : [];
    state.offers = [];
  }

  const compareIds = readStorage(STORAGE_KEYS.compare, []);
  if (Array.isArray(compareIds)) {
    state.compare = compareIds.filter((id) => Boolean(getById(id))).slice(0, 3);
  }

  const cookies = readStorage(STORAGE_KEYS.cookies, null);
  const analyticsInput = document.querySelector('#cookie-form input[name="analytics"]');
  if (cookies && typeof cookies.analytics === "boolean" && analyticsInput) {
    analyticsInput.checked = cookies.analytics;
  }

  loadUrlParams();
}

function handleAuthReturn() {
  try {
    const params = new URLSearchParams(window.location.search);
    const propertyId = params.get("property");
    const intent = params.get("intent");
    const welcome = params.get("welcome");
    const session = getSession();

    if (welcome === "1" && session) {
      showToast(`Welcome back, ${session.name}!`);
    }
    if (propertyId && getById(propertyId)) {
      openDetails(propertyId);
      if (intent === "buy" && session) {
        openBuyModal(propertyId);
      }
    }
    if (propertyId || intent || welcome) {
      syncUrlParams();
    }
  } catch (e) {}
}

function setupPageTransitions() {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  window.addEventListener("pageshow", () => {
    document.body.classList.remove("is-leaving");
  });
  if (reduce) return;
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const link = event.target.closest("a[href]");
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || link.target === "_blank") return;
    let url;
    try {
      url = new URL(link.href, window.location.href);
    } catch (e) {
      return;
    }
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname && url.search === window.location.search) return;
    event.preventDefault();
    document.body.classList.add("is-leaving");
    window.setTimeout(() => {
      window.location.href = url.toString();
    }, 650);
  });
}

async function init() {
  setupPageTransitions();
  overlays.navDrawer = document.getElementById("nav-drawer-overlay");
  overlays.saved = document.getElementById("saved-overlay");
  overlays.list = document.getElementById("list-overlay");
  overlays.details = document.getElementById("details-overlay");
  overlays.compare = document.getElementById("compare-overlay");
  overlays.legal = document.getElementById("legal-overlay");
  overlays.authPrompt = document.getElementById("auth-prompt-overlay");
  overlays.buy = document.getElementById("buy-overlay");
  renderFormAmenities(["Washer/Dryer", "Workspace"]);
  initCustomSelects();
  bindEvents();
  await hydrateState();
  renderAuthHeader();
  syncControls();
  refresh();
  renderSaved();
  renderTours();
  renderOffers();
  renderCompareBar();
  handleAuthReturn();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}


/* Light / dark mode switch. The choice is remembered in this browser. */
(function setupThemeToggle() {
  const root = document.documentElement;
  const button = document.getElementById("theme-toggle");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!button) return;
  function apply(theme) {
    root.setAttribute("data-theme", theme);
    button.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0A0A0B" : "#FAFAF8");
    try { localStorage.setItem("hsy-theme", theme); } catch (e) {}
  }
  apply(root.getAttribute("data-theme") === "light" ? "light" : "dark");
  button.addEventListener("click", () => {
    apply(root.getAttribute("data-theme") === "light" ? "dark" : "light");
  });
})();
