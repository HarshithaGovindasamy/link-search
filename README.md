# 🌍 SDG Live Search + Static File Server

> A full-stack mini project built around **SDG 4 (Quality Education)** and **SDG 9 (Industry, Innovation & Infrastructure)** — featuring a real-time search UI served by an Express.js static file server.

---

## 🎯 What This Project Does

| Feature | Details |
|---|---|
| **Live Search Filter** | Real-time keyword search with text highlighting across 12 global SDG initiatives |
| **Category Filter** | Toggle between All / SDG 4 / SDG 9 with animated card transitions |
| **Static File Server** | `express.static()` middleware serves the entire `/public` folder |
| **JSON REST API** | `/api/items` endpoint with `?q=` and `?category=` query params |
| **SDG Theme** | 12 real-world tech initiatives split evenly across SDG 4 and SDG 9 |

---

## 📁 Project Structure

```
sdg-live-search/
├── public/
│   └── index.html      ← Live Search Filter UI (HTML + CSS + Vanilla JS)
├── server.js           ← Express static server + /api/items endpoint
├── package.json        ← Dependencies & npm scripts
├── .gitignore          ← Ignores node_modules, logs, etc.
└── README.md           ← This file
```

---

## 🚀 Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start

# 3. Open in browser
# → http://localhost:3000
```

For **live-reload** during development:
```bash
npm run dev     # uses nodemon
```

---

## 🔌 API Reference

### `GET /api/items`

Returns all initiatives (or a filtered subset).

| Param | Type | Description |
|---|---|---|
| `q` | string | Keyword search (title, description, tags) |
| `category` | string | `SDG 4` or `SDG 9` |

**Examples:**

```
GET /api/items
GET /api/items?q=solar
GET /api/items?category=SDG+9
GET /api/items?q=AI&category=SDG+4
```

**Sample Response:**
```json
{
  "total": 2,
  "query": "AI",
  "category": "SDG 4",
  "items": [
    {
      "id": 1,
      "title": "Khan Academy AI Tutor",
      "category": "SDG 4",
      "tags": ["AI", "e-learning", "personalised", "K-12"],
      "description": "Adaptive AI tutor delivering personalised K-12 content..."
    }
  ]
}
```

### `GET /health`
Returns server uptime status.

---

## 📤 Push to GitHub

```bash
# Inside the project folder:
git init
git add .
git commit -m "Initial commit: SDG Live Search + Static File Server"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

> Replace `YOUR_USERNAME` and `YOUR_REPO` with your actual GitHub username and repository name.

---

## 🎨 SDG Alignment

| SDG | Goal | Initiatives Covered |
|---|---|---|
| **SDG 4** | Quality Education | Khan Academy AI Tutor, One Laptop Per Child, UNESCO Open School, Girls Who Code, Raspberry Pi Classrooms, MIT OCW |
| **SDG 9** | Industry, Innovation & Infrastructure | Starlink Rural Broadband, 3D-Printed Bridges, African Smart Grid, Hyperloop Freight, Open-Source 5G, AI Rail Maintenance |

---

## 🛠 Tech Stack

- **Frontend:** Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Backend:** Node.js + Express 4
- **Fonts:** Syne + Space Grotesk (Google Fonts)
- **No build step required** — runs directly with Node.js

---

## 📄 License

MIT © 2024
