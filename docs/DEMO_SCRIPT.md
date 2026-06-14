# RescueMind AI — Hackathon Demo Script

**Duration:** 5-7 minutes | **Format:** Live demo + narration

---

## Opening (30 seconds)

> "What if, the moment an emergency is called in, 7 AI agents immediately got to work — analyzing the threat, predicting how it spreads, allocating every resource, finding the best hospitals, dispatching alerts, and building a response plan — all in under 10 seconds? That's RescueMind AI."

Open the dashboard. Point to live stats.

> "This is our Emergency Command Center. Right now we're tracking 247 incidents, 12 critical, 14 active. Every number here is live."

---

## The Emergency (1 minute)

Navigate to Emergency Intake tab.

> "Let me show you what happens when a real emergency comes in."

Type or click the scenario:
**"Building fire at Jubilee Hills Road No. 36, multiple people trapped on 5th floor, smoke spreading to floors 4 and 6"**

> "I'm going to hit Analyze. Watch what happens."

Click "Launch Multi-Agent Analysis."

---

## Agent Hub (2 minutes)

The tab switches to Agent Hub automatically. Walk through each agent activating.

> "Agent 1, our Analysis Agent, is classifying this right now. It's detecting category — Fire — risk level — Critical — with 94% confidence."

> "Agent 3, Prediction, is forecasting that without intervention this escalates to a mass casualty event within 2 hours."

> "Agent 2, Resource Allocation, just calculated 6 ambulances, 4 fire trucks, 8 police units — 67 total personnel."

> "Agents 4 through 7 are simultaneously finding hospitals, dispatching alerts, building an action plan, and surfacing trend data."

Wait for completion.

> "All 7 agents complete. In under 10 seconds, we have a full emergency response package."

---

## Results Walkthrough (2 minutes)

Navigate back to Emergency Intake tab results panel.

**Analysis:** Risk badge (Critical), category (Fire), 94% confidence bar.
**Resources:** Show the unit grid — 6 ambulances, 4 fire trucks.
**Hospital:** KIMS Hospital, 2.1km, 5 minutes.
**Actions:** Read 2-3 immediate action items.

Navigate to Alert Center.

> "Four alerts were automatically dispatched: Critical to Fire Department via radio, High to Police via radio, High to KIMS Hospital via phone, Medium public warning via SMS."

Navigate to Incident Map.

> "Every incident is plotted on our heatmap. Red zones are critical, amber are high risk. Disaster coordinators can see the full picture at a glance."

---

## Analytics (30 seconds)

Navigate to Analytics tab.

> "Our Analytics Agent detected a recurring pattern in the Jubilee Hills corridor — 3 similar incidents in 24 hours. It's recommending a permanent fire safety audit. This is predictive intelligence, not just reactive response."

---

## Close (30 seconds)

Navigate back to dashboard.

> "RescueMind AI isn't just a dashboard — it's a complete AI-powered emergency brain. Seven agents, one mission: save lives faster. We've built the backend in Spring Boot with full persistence, the AI layer on Claude, and a command center UI designed for real-world emergency teams. Thank you."

---

## Judge Q&A Prep

**Q: How do the agents actually collaborate?**
A: They run sequentially — each agent's output becomes context for the next. Analysis feeds Prediction, both feed Resources, and so on. This chain-of-context reasoning produces more accurate outputs than independent calls.

**Q: What if the AI gives wrong information?**
A: Every output has a confidence score. Low confidence triggers a human-review flag. The system is decision support, not autonomous action — humans remain in command.

**Q: Can this scale to national level?**
A: The backend is stateless and containerized. Replace H2 with PostgreSQL, add Redis caching, deploy on AWS ECS with auto-scaling. We've already designed the path.

**Q: How long did this take to build?**
A: The core multi-agent architecture, full backend, and complete UI — end to end.
