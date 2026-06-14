# RescueMind AI — Architecture Document

## System Overview

```
User → React Frontend → Spring Boot API → AgentOrchestrationService
                                               │
                    ┌──────────────────────────┤
                    │          │          │    │
              Agent 1     Agent 2    Agent 3  ...Agent 7
             Analysis    Resource   Prediction  Analytics
                    │                         │
                    └──────── Anthropic API ──┘
                                    │
                               H2 Database
                           (7 JPA Entity Tables)
```

## Agent Execution Order

1. Emergency Analysis Agent — classifies type, severity, confidence
2. Prediction Agent — forecasts 24h/72h trajectory
3. Resource Allocation Agent — calculates units needed
4. Hospital Recommendation Agent — finds nearest facilities
5. Alert Generation Agent — creates targeted notifications
6. Decision Support Agent — produces action plans
7. Analytics Agent — surfaces trends and insights

## Database Schema (7 Tables)

- emergency_reports — core incident data
- resource_allocations — unit counts per incident
- hospital_recommendations — facility matches per incident
- alert_logs — dispatched notifications
- prediction_logs — forecast data
- decision_support — action plans and evacuation plans
- analytics_summaries — pattern and trend data

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Language | Java 21 |
| Framework | Spring Boot 3.2 |
| Persistence | Spring Data JPA + H2 |
| AI Engine | Anthropic Claude Sonnet |
| Frontend | React 18 + Vite |
| Charts | Recharts |
| Maps | React Leaflet |
| Animations | Framer Motion |

## Scalability Path

- Replace H2 with PostgreSQL for production persistence
- Add Redis caching for dashboard stat queries
- Make agent calls async with Spring @Async + CompletableFuture
- Deploy backend on AWS ECS or GCP Cloud Run
- Add Nginx reverse proxy + SSL termination
- Add API Gateway for rate limiting and auth
