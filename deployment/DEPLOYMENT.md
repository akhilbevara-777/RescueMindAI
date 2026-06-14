# RescueMind AI — Deployment Guide

## Local Development

### Step 1 — Clone & Configure

```bash
git clone https://github.com/your-org/rescuemind-ai.git
cd rescuemind-ai
```

### Step 2 — Backend

```bash
cd backend
export ANTHROPIC_API_KEY=sk-ant-api03-YOUR-KEY-HERE
mvn clean install -DskipTests
mvn spring-boot:run
```

Backend runs at http://localhost:8080
H2 Console at http://localhost:8080/h2-console (URL: jdbc:h2:mem:rescuemind)

### Step 3 — Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env: VITE_API_URL=http://localhost:8080/api
npm run dev
```

Frontend runs at http://localhost:5173

---

## Docker Deployment

### docker-compose.yml

```yaml
version: '3.9'
services:
  backend:
    build: ./backend
    ports:
      - "8080:8080"
    environment:
      - ANTHROPIC_API_KEY=${ANTHROPIC_API_KEY}
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8080/api/dashboard"]
      interval: 30s
      timeout: 10s
      retries: 3

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend
    environment:
      - VITE_API_URL=http://backend:8080/api
```

### Backend Dockerfile

```dockerfile
FROM eclipse-temurin:21-jdk-alpine AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN ./mvnw clean package -DskipTests

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

### Frontend Dockerfile

```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

### Run with Docker

```bash
export ANTHROPIC_API_KEY=sk-ant-...
docker-compose up --build
```

---

## AWS Deployment (ECS + RDS)

### Prerequisites
- AWS CLI configured
- ECR repository created
- RDS PostgreSQL instance (for production)

### Steps

```bash
# 1. Build and push images
aws ecr get-login-password --region ap-south-1 | docker login --username AWS --password-stdin $ECR_REGISTRY

docker build -t rescuemind-backend ./backend
docker tag rescuemind-backend:latest $ECR_REGISTRY/rescuemind-backend:latest
docker push $ECR_REGISTRY/rescuemind-backend:latest

# 2. For production, update application.properties:
# spring.datasource.url=jdbc:postgresql://${RDS_HOST}:5432/rescuemind
# spring.datasource.username=${DB_USER}
# spring.datasource.password=${DB_PASS}

# 3. Deploy ECS service using task definition
aws ecs update-service --cluster rescuemind --service backend --force-new-deployment
```

---

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `ANTHROPIC_API_KEY` | Yes | Anthropic API key (sk-ant-...) |
| `VITE_API_URL` | Frontend | Backend API base URL |
| `SPRING_PROFILES_ACTIVE` | No | `dev` or `prod` |
| `DB_HOST` | Prod only | PostgreSQL host |
| `DB_USER` | Prod only | Database username |
| `DB_PASS` | Prod only | Database password |

---

## Health Checks

```bash
# Backend health
curl http://localhost:8080/api/dashboard

# Test emergency analysis
curl -X POST http://localhost:8080/api/emergency/analyze \
  -H "Content-Type: application/json" \
  -d '{"message": "Test fire emergency", "location": "Hyderabad"}'
```

---

## Production Checklist

- [ ] ANTHROPIC_API_KEY set as secret (not in code)
- [ ] H2 replaced with PostgreSQL
- [ ] CORS restricted to production domain
- [ ] SSL/TLS configured
- [ ] API rate limiting enabled
- [ ] Logging to CloudWatch/Stackdriver
- [ ] Health checks configured
- [ ] Auto-scaling rules set
