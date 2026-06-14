# ⚡ RescueMind AI

### AI-Powered Multi-Agent Emergency Intelligence Platform

> Built for national-level hackathons. Production-grade architecture. 7 collaborative AI agents.

---

## 🚀 What is RescueMind AI?

RescueMind AI is a futuristic emergency management platform that deploys **7 specialized AI agents** the moment an emergency is reported. Within seconds, the system classifies the threat, predicts escalation, allocates resources, recommends hospitals, dispatches alerts, generates action plans, and surfaces analytics — all in parallel.

---

## 🤖 The 7 AI Agents

| Agent | Role | Output |
|-------|------|--------|
| **Analysis Agent** | Classifies emergency type and severity | Category, Risk Level, Priority, Confidence |
| **Resource Agent** | Determines required resources | Ambulances, Fire Trucks, Police, Teams |
| **Prediction Agent** | Forecasts incident trajectory | 24h/72h forecasts, Spread Risk |
| **Hospital Agent** | Recommends nearest suitable hospitals | Name, Specialization, Travel Time |
| **Alert Agent** | Auto-generates targeted alerts | Fire Dept, Police, Hospitals, Public |
| **Decision Agent** | Produces actionable response plans | Evacuation, Traffic, Safety Measures |
| **Analytics Agent** | Detects patterns and trends | Hotspots, Trends, Insights |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   React Frontend (Vite)                  │
│   Dashboard │ Intake │ Agent Hub │ Map │ Alerts │ Analytics│
└──────────────────────┬──────────────────────────────────┘
                       │ REST API
┌──────────────────────▼──────────────────────────────────┐
│              Spring Boot Backend (Java 21)                │
│         AgentOrchestrationService                        │
│    Agent1→Agent2→Agent3→Agent4→Agent5→Agent6→Agent7     │
└──────────────────────┬──────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │              │
   H2 Database   Anthropic API   RestTemplate
```

---

## 📁 Project Structure

```
rescuemind/
├── backend/
│   ├── pom.xml
│   └── src/main/java/com/rescuemind/
│       ├── RescueMindApplication.java
│       ├── config/          CorsConfig.java
│       ├── controller/      EmergencyController.java
│       ├── dto/             EmergencyRequest, Response, DashboardStats
│       ├── entity/          7 JPA Entities
│       ├── repository/      7 Spring Data Repositories
│       └── service/         AgentOrchestrationService.java
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── App.jsx          (full platform UI)
│       ├── index.css
│       └── services/api.js
└── docs/
    ├── API.md
    ├── ARCHITECTURE.md
    └── DEPLOYMENT.md
```

---

## ⚡ Quick Start

### Prerequisites
- Java 21+
- Node.js 18+
- Maven 3.8+
- Anthropic API Key

### Backend
```bash
cd backend
export ANTHROPIC_API_KEY=sk-ant-...
mvn spring-boot:run
# Server starts at http://localhost:8080
# H2 Console: http://localhost:8080/h2-console
```

### Frontend
```bash
cd frontend
npm install
echo "VITE_API_URL=http://localhost:8080/api" > .env
npm run dev
# App opens at http://localhost:5173
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/emergency/analyze` | Trigger all 7 agents |
| `GET` | `/api/dashboard` | Live statistics |
| `GET` | `/api/history` | Recent reports |
| `GET` | `/api/predictions` | Latest forecasts |
| `GET` | `/api/resources` | Resource allocations |
| `GET` | `/api/hospitals` | Hospital recommendations |
| `GET` | `/api/alerts` | Active alerts |
| `GET` | `/api/analytics` | Trend analytics |
| `GET` | `/api/reports/{id}` | Full report detail |
| `PATCH` | `/api/reports/{id}/status` | Update status |

---

## 🎯 Demo Script

1. Open dashboard — live stats, alerts, incident list
2. Navigate to Emergency Intake
3. Click scenario: "Building fire with multiple people trapped"
4. Click "Launch Multi-Agent Analysis" — watch agents activate
5. Switch to Agent Hub — see all 7 agents complete in sequence
6. View results: risk classification, resources, hospitals, alerts
7. Navigate to Incident Map — see heatmap with markers
8. Analytics tab — trend charts, category distribution
9. Alert Center — all generated alerts with channels
10. History — full incident log

---

## 🌟 Hackathon Highlights

- **Multi-Agent AI** — 7 specialized agents collaborate sequentially
- **Real-Time Collaboration View** — watch agents process live
- **Cyberpunk Dashboard** — Orbitron font, neon highlights, glassmorphism
- **Confidence Scoring** — every AI decision has a confidence %
- **Full Backend Persistence** — H2 database, Spring Data JPA
- **Production API** — 10 REST endpoints, CORS, error handling
- **Mobile Responsive** — works on all screen sizes
- **Voice Input Ready** — react-speech-recognition integrated

---

## 🔮 Future Scope

- Satellite imagery integration via Google Earth Engine
- WhatsApp/Telegram bot for public reporting
- Drone coordination module
- Multi-city / state-level deployment
- Real hospital API integration (NHA Ayushman)
- ML model for local incident prediction
- Offline PWA mode for field responders
- Multi-language support (Hindi, Telugu, Tamil)
- Integration with NDMA disaster management portal

---

## 👥 Team

Built as part of national AI hackathon submission.

**Stack:** Java 21 · Spring Boot 3.2 · React 18 · Vite · Anthropic Claude · H2 · Recharts

---

*RescueMind AI — "When every second counts, intelligence matters."*
