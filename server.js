/**
 * server.js
 * Express Static File Server + Live Search JSON API
 * SDG 4 (Quality Education) & SDG 9 (Industry, Innovation & Infrastructure)
 */

const express = require("express");
const path    = require("path");

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── Static Middleware ────────────────────────────────────────────────────────
// Serves everything inside /public (HTML, CSS, JS, images, etc.)
app.use(express.static(path.join(__dirname, "public")));

// ─── Dataset ─────────────────────────────────────────────────────────────────
const items = [
  {
    id: 1,
    title: "Khan Academy AI Tutor",
    category: "SDG 4",
    tags: ["AI", "e-learning", "personalised", "K-12"],
    description:
      "Adaptive AI tutor delivering personalised K-12 content to 135 million learners across 190 countries for free.",
  },
  {
    id: 2,
    title: "One Laptop Per Child 2.0",
    category: "SDG 4",
    tags: ["hardware", "offline", "solar", "rural"],
    description:
      "Solar-powered, offline-capable tablets preloaded with open curriculum — targeting 50 million children in low-connectivity regions.",
  },
  {
    id: 3,
    title: "UNESCO Open School Network",
    category: "SDG 4",
    tags: ["satellite", "virtual classroom", "developing nations"],
    description:
      "Satellite-linked virtual classrooms connecting rural schools in 40 developing nations, serving over 2 million students annually.",
  },
  {
    id: 4,
    title: "Girls Who Code Global Hub",
    category: "SDG 4",
    tags: ["coding", "gender equity", "bootcamp", "mentorship"],
    description:
      "Free coding bootcamps and mentorship programmes closing the gender gap in tech education across 60+ countries.",
  },
  {
    id: 5,
    title: "Raspberry Pi Foundation Classrooms",
    category: "SDG 4",
    tags: ["hardware", "open-source", "digital literacy", "low-cost"],
    description:
      "Low-cost computing hardware and open-source curricula bringing digital literacy to under-resourced schools worldwide.",
  },
  {
    id: 6,
    title: "MIT OpenCourseWare Expansion",
    category: "SDG 4",
    tags: ["STEM", "university", "open access", "multilingual"],
    description:
      "Full university-level STEM courses — lecture notes, assignments, exams — freely available in 12 languages to 300 million users.",
  },
  {
    id: 7,
    title: "SpaceX Starlink Rural Broadband",
    category: "SDG 9",
    tags: ["satellite", "broadband", "connectivity", "LEO"],
    description:
      "Low-earth-orbit satellite internet delivering high-speed connectivity to remote regions, enabling digital commerce and telemedicine.",
  },
  {
    id: 8,
    title: "3D-Printed Bridge Infrastructure",
    category: "SDG 9",
    tags: ["3D printing", "robotics", "construction", "rural"],
    description:
      "Robotic 3D printing constructs durable pedestrian bridges in days at 40 % of conventional cost — deployed across rural Southeast Asia.",
  },
  {
    id: 9,
    title: "African Smart Grid Initiative",
    category: "SDG 9",
    tags: ["smart grid", "solar", "AI", "energy", "off-grid"],
    description:
      "AI-managed micro-grid systems combining solar, wind, and battery storage to provide reliable energy to 10 000 off-grid villages.",
  },
  {
    id: 10,
    title: "Hyperloop Freight Corridor",
    category: "SDG 9",
    tags: ["hyperloop", "freight", "emissions", "logistics"],
    description:
      "Vacuum-tube freight network reducing cross-continental logistics emissions by 90 % while cutting delivery times by 70 %.",
  },
  {
    id: 11,
    title: "Open-Source 5G Toolkit",
    category: "SDG 9",
    tags: ["5G", "open-source", "telecom", "community"],
    description:
      "Community-deployable 5G base stations using commodity hardware — empowering municipalities to build their own mobile networks at minimal cost.",
  },
  {
    id: 12,
    title: "AI Predictive Maintenance Rail",
    category: "SDG 9",
    tags: ["AI", "machine learning", "railway", "safety", "IoT"],
    description:
      "Machine-learning sensors on national rail systems predicting failures before they occur, reducing downtime by 65 % and improving safety.",
  },
];

// ─── API Route ────────────────────────────────────────────────────────────────
/**
 * GET /api/items
 * Query params:
 *   ?q=<keyword>          — case-insensitive full-text search on title + description + tags
 *   ?category=<SDG 4|SDG 9> — filter by SDG category
 *
 * Example:
 *   GET /api/items?q=solar&category=SDG+9
 */
app.get("/api/items", (req, res) => {
  const { q, category } = req.query;
  let results = [...items];

  // Category filter
  if (category && category !== "all") {
    results = results.filter(
      (item) => item.category.toLowerCase() === category.toLowerCase()
    );
  }

  // Keyword search
  if (q && q.trim() !== "") {
    const keyword = q.trim().toLowerCase();
    results = results.filter(
      (item) =>
        item.title.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword) ||
        item.tags.some((tag) => tag.toLowerCase().includes(keyword))
    );
  }

  res.json({
    total: results.length,
    query: q || null,
    category: category || "all",
    items: results,
  });
});

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get("/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// ─── 404 Fallback ─────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  🌍  SDG Live Search Server`);
  console.log(`  ─────────────────────────────`);
  console.log(`  Local:   http://localhost:${PORT}`);
  console.log(`  API:     http://localhost:${PORT}/api/items`);
  console.log(`  Health:  http://localhost:${PORT}/health\n`);
});
