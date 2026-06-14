# RescueMind AI — API Documentation

Base URL: `http://localhost:8080/api`

---

## POST /emergency/analyze

Triggers all 7 AI agents to process an emergency report.

**Request Body:**
```json
{
  "message": "Building fire at Jubilee Hills Road No. 36, multiple people trapped on 5th floor",
  "location": "Hyderabad, Telangana",
  "reporterName": "John Doe",
  "reporterContact": "+91-9876543210"
}
```

**Response:** Full JSON with 7 agent outputs: analysis, resources, prediction, hospitals, alerts, decision, analytics plus reportId and processedAt.

**Status Codes:** 200 OK | 400 Bad Request | 500 Internal Server Error

---

## GET /dashboard

Returns live platform statistics including total reports, active incidents, risk distribution, category distribution, avg response time, and resolution rate.

---

## GET /history

Returns the 10 most recent emergency reports ordered by timestamp descending.

---

## GET /predictions

Returns the 5 most recent prediction logs.

---

## GET /resources

Returns all resource allocation records.

---

## GET /hospitals

Returns all hospital recommendation records.

---

## GET /alerts

Returns the 20 most recent alert log entries.

---

## GET /analytics

Returns all analytics summary records.

---

## GET /reports/{id}

Returns a full report detail including the emergency report, hospitals, alerts, resources, decision support, and analytics for that incident.

---

## PATCH /reports/{id}/status?status=RESOLVED

Updates the status of an emergency report. Valid values: ACTIVE, RESOLVED, ESCALATED.
