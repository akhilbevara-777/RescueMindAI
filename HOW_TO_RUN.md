# ⚡ RescueMind AI — How to Run in VS Code

---

## 🆓 Step 1 — Get a FREE API Key (OpenRouter)

Anthropic is paid. Use **OpenRouter** — it's free.

1. Go to **https://openrouter.ai**
2. Click **Sign Up** (use Google or GitHub)
3. Go to **Keys** tab → click **Create Key**
4. Copy the key — it looks like: `-xxxxxxxxxxxxxxxx`

Free models included:
- `meta-llama/llama-3.1-8b-instruct:free` ✅ (used by default)
- `google/gemma-2-9b-it:free` ✅
- `mistralai/mistral-7b-instruct:free` ✅

---

## 🖥️ Step 2 — Prerequisites (install once)

| Tool | Version | Download |
|------|---------|----------|
| Java JDK | 21+ | https://adoptium.net |
| Maven | 3.8+ | https://maven.apache.org/download |
| Node.js | 18+ | https://nodejs.org |
| VS Code | Latest | https://code.visualstudio.com |

**VS Code Extensions to install:**
- Extension Pack for Java (Microsoft)
- Spring Boot Extension Pack (VMware)
- Prettier - Code formatter

---

## 📂 Step 3 — Open Project in VS Code

```
1. Extract RescueMindAI_Complete_Project.zip
2. Open VS Code
3. File → Open Folder → select the "rescuemind" folder
```

---

## 🔑 Step 4 — Set Your API Key

### Frontend (Required — do this first)

Open the file: `frontend/index.html`

Find this line and paste your key:
```html
window.OPENROUTER_API_KEY = "-PASTE-YOUR-KEY-HERE";
```
Replace `-PASTE-YOUR-KEY-HERE` with your actual key. Save the file.

---

### Backend (Optional — only needed if running backend)

**Mac / Linux:**
```bash
export OPENROUTER_API_KEY=-your-key-here
```

**Windows CMD:**
```cmd
set OPENROUTER_API_KEY=-your-key-here
```

**Windows PowerShell:**
```powershell
$env:OPENROUTER_API_KEY="-your-key-here"
```

---

## ▶️ Step 5 — Run the Frontend Only (Easiest — No Java needed)

Open a terminal in VS Code (`Ctrl + backtick`):

```bash
cd frontend
npm install
npm run dev
```

Open browser → **http://localhost:5173**

✅ Full platform works immediately. All 7 AI agents call OpenRouter directly.

---

## ▶️ Step 6 — Run Full Stack (Frontend + Backend)

Open **two terminals** in VS Code:

**Terminal 1 — Backend:**
```bash
cd backend
mvn spring-boot:run
```
Wait for: `Started RescueMindApplication on port 8080`

**Terminal 2 — Frontend:**
```bash
cd frontend
npm install
npm run dev
```

Open browser → **http://localhost:5173**

---

## ✅ Verify Everything Works

1. Open **http://localhost:5173** — Dashboard loads with sample data
2. Go to **Emergency Intake** tab
3. Click any scenario button (e.g., 🔥 Building Fire)
4. Click **Launch Multi-Agent Analysis**
5. Watch all 7 agents activate in the **Agent Hub** tab
6. Results appear with risk analysis, resources, hospitals, alerts

---

## 🗂️ Project Structure

```
rescuemind/
├── .vscode/                    ← VS Code settings + launch configs
├── frontend/                   ← React app (run this to demo)
│   ├── index.html              ← 🔑 PASTE YOUR API KEY HERE
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx             ← Root component
│       ├── RescueMindAI.jsx    ← Complete 9-tab platform (1300+ lines)
│       ├── main.jsx
│       ├── index.css
│       └── services/api.js     ← Backend API calls (optional)
├── backend/                    ← Spring Boot Java 21 (optional)
│   ├── pom.xml
│   └── src/main/java/com/rescuemind/
│       ├── agent/              ← 7 AI Agent classes + BaseAgent
│       ├── config/             ← CORS, Security, DataSeeder
│       ├── controller/         ← 10 REST API endpoints
│       ├── dto/                ← Request/Response objects
│       ├── entity/             ← 7 JPA database tables
│       ├── repository/         ← Spring Data queries
│       └── service/            ← Business logic
├── docs/                       ← API docs, architecture, demo script
├── deployment/                 ← Docker + Nginx files
├── HOW_TO_RUN.md               ← This file
└── README.md                   ← Full project documentation
```

---

## 🔧 Troubleshooting

| Problem | Fix |
|---------|-----|
| AI gives mock/error response | Check your key in `frontend/index.html` |
| `npm: command not found` | Install Node.js 18+ from nodejs.org |
| `mvn: command not found` | Install Maven or skip backend (frontend works alone) |
| `java: command not found` | Install JDK 21 from adoptium.net |
| Port 5173 in use | Stop other processes or change port in `vite.config.js` |
| Port 8080 in use | `lsof -ti:8080 \| xargs kill` (Mac/Linux) |
| CORS error | Make sure backend is running on port 8080 first |
| OpenRouter 429 error | Free tier rate limit — wait 10 seconds and retry |
| Blank/empty AI response | OpenRouter key may be invalid — regenerate at openrouter.ai |

---

## 🌐 API Keys Reference

| Provider | Cost | Link | Format |
|----------|------|------|--------|
| OpenRouter | **FREE** tier available | https://openrouter.ai | `-...` |
| Anthropic | Paid (~$3/M tokens) | https://console.anthropic.com | `sk-ant-...` |

---

*RescueMind AI — "When every second counts, intelligence matters."*
