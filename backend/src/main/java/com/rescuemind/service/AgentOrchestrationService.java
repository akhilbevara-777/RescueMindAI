package com.rescuemind.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.rescuemind.agent.*;
import com.rescuemind.dto.EmergencyRequest;
import com.rescuemind.dto.EmergencyResponse;
import com.rescuemind.entity.*;
import com.rescuemind.repository.*;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
public class AgentOrchestrationService {

    private final EmergencyAnalysisAgent    analysisAgent;
    private final ResourceAllocationAgent   resourceAgent;
    private final PredictionAgent           predictionAgent;
    private final HospitalRecommendationAgent hospitalAgent;
    private final AlertAgent                alertAgent;
    private final DecisionSupportAgent      decisionAgent;
    private final AnalyticsAgent            analyticsAgent;

    private final EmergencyReportRepository    reportRepo;
    private final ResourceAllocationRepository resourceRepo;
    private final AlertLogRepository           alertRepo;
    private final HospitalRecommendationRepository hospitalRepo;
    private final PredictionLogRepository      predictionRepo;
    private final DecisionSupportRepository    decisionRepo;
    private final AnalyticsSummaryRepository   analyticsRepo;

    private final ObjectMapper objectMapper = new ObjectMapper();

    public AgentOrchestrationService(
            EmergencyAnalysisAgent analysisAgent,
            ResourceAllocationAgent resourceAgent,
            PredictionAgent predictionAgent,
            HospitalRecommendationAgent hospitalAgent,
            AlertAgent alertAgent,
            DecisionSupportAgent decisionAgent,
            AnalyticsAgent analyticsAgent,
            EmergencyReportRepository reportRepo,
            ResourceAllocationRepository resourceRepo,
            AlertLogRepository alertRepo,
            HospitalRecommendationRepository hospitalRepo,
            PredictionLogRepository predictionRepo,
            DecisionSupportRepository decisionRepo,
            AnalyticsSummaryRepository analyticsRepo) {
        this.analysisAgent  = analysisAgent;
        this.resourceAgent  = resourceAgent;
        this.predictionAgent = predictionAgent;
        this.hospitalAgent  = hospitalAgent;
        this.alertAgent     = alertAgent;
        this.decisionAgent  = decisionAgent;
        this.analyticsAgent = analyticsAgent;
        this.reportRepo     = reportRepo;
        this.resourceRepo   = resourceRepo;
        this.alertRepo      = alertRepo;
        this.hospitalRepo   = hospitalRepo;
        this.predictionRepo = predictionRepo;
        this.decisionRepo   = decisionRepo;
        this.analyticsRepo  = analyticsRepo;
    }

    public EmergencyResponse processEmergency(EmergencyRequest request) throws Exception {
        // 1. Save initial report
        EmergencyReport report = new EmergencyReport();
        report.setMessage(request.getMessage());
        report.setLocation(request.getLocation() != null ? request.getLocation() : "Unknown");
        report = reportRepo.save(report);
        final Long reportId = report.getId();

        String ctx = "Emergency: " + request.getMessage() + "\nLocation: " + request.getLocation();

        // 2. Agent 1 — Analysis
        Map<String, Object> analysis = analysisAgent.analyze(request.getMessage(), request.getLocation());
        updateReport(report, analysis);
        String ctx2 = ctx + "\nAnalysis: " + toJson(analysis);

        // 3. Agent 3 — Prediction
        Map<String, Object> prediction = predictionAgent.predict(ctx2);
        savePrediction(reportId, prediction);

        // 4. Agent 2 — Resources
        Map<String, Object> resources = resourceAgent.allocate(ctx2);
        saveResources(reportId, resources);

        // 5. Agent 4 — Hospitals
        Map<String, Object> hospitals = hospitalAgent.recommend(ctx2);
        saveHospitals(reportId, hospitals);

        // 6. Agent 5 — Alerts
        Map<String, Object> alerts = alertAgent.generateAlerts(ctx2);
        saveAlerts(reportId, alerts);

        // 7. Agent 6 — Decision
        Map<String, Object> decision = decisionAgent.decide(ctx2);
        saveDecision(reportId, decision);

        // 8. Agent 7 — Analytics
        Map<String, Object> analytics = analyticsAgent.analyze(ctx);
        saveAnalytics(reportId, analytics);

        // Build final response
        EmergencyResponse resp = new EmergencyResponse();
        resp.setReportId(reportId);
        resp.setAnalysis(analysis);
        resp.setResources(resources);
        resp.setPrediction(prediction);
        resp.setHospitals(hospitals);
        resp.setAlerts(alerts);
        resp.setDecision(decision);
        resp.setAnalytics(analytics);
        resp.setStatus("PROCESSED");
        resp.setProcessedAt(LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        return resp;
    }

    // ── Persistence helpers ───────────────────────────────────
    private void updateReport(EmergencyReport r, Map<String, Object> a) {
        r.setCategory((String) a.getOrDefault("category", "Unknown"));
        r.setRiskLevel((String) a.getOrDefault("riskLevel", "Medium"));
        r.setPriority((String) a.getOrDefault("priority", "P2"));
        Object conf = a.get("confidence");
        if (conf instanceof Number n) r.setConfidenceScore(n.doubleValue());
        r.setAffectedArea((String) a.getOrDefault("affectedArea", ""));
        r.setEstimatedVictims((String) a.getOrDefault("estimatedVictims", ""));
        r.setAiSummary((String) a.getOrDefault("summary", ""));
        reportRepo.save(r);
    }

    private void savePrediction(Long rid, Map<String, Object> d) {
        PredictionLog p = new PredictionLog();
        p.setReportId(rid);
        p.setCurrentStatus((String) d.getOrDefault("currentStatus", "Unknown"));
        p.setForecast24h((String) d.getOrDefault("24hrForecast", "Unknown"));
        p.setForecast72h((String) d.getOrDefault("72hrForecast", "Unknown"));
        p.setSpreadRisk((String) d.getOrDefault("spreadRisk", "Medium"));
        p.setCasualtyRisk((String) d.getOrDefault("casualtyRisk", "Medium"));
        p.setEconomicImpact((String) d.getOrDefault("economicImpact", "Medium"));
        p.setPeakLoadTime((String) d.getOrDefault("peakLoadTime", ""));
        Object cs = d.get("confidenceScore");
        if (cs instanceof Number n) p.setConfidenceScore(n.intValue());
        p.setKeyFactors(toJson(d.get("keyFactors")));
        predictionRepo.save(p);
    }

    private void saveResources(Long rid, Map<String, Object> d) {
        ResourceAllocation r = new ResourceAllocation();
        r.setReportId(rid);
        r.setAmbulances(toInt(d.get("ambulances")));
        r.setFireTrucks(toInt(d.get("fireTrucks")));
        r.setPoliceUnits(toInt(d.get("policeUnits")));
        r.setMedicalTeams(toInt(d.get("medicalTeams")));
        r.setRescueTeams(toInt(d.get("rescueTeams")));
        r.setHelicopters(toInt(d.get("helicopters")));
        r.setTotalPersonnel(toInt(d.get("totalPersonnel")));
        r.setEstimatedCost((String) d.getOrDefault("estimatedCost", ""));
        r.setDeploymentTime((String) d.getOrDefault("deploymentTime", ""));
        r.setRationale((String) d.getOrDefault("rationale", ""));
        resourceRepo.save(r);
    }

    @SuppressWarnings("unchecked")
    private void saveHospitals(Long rid, Map<String, Object> d) {
        for (String[] tier : new String[][]{{"primary","PRIMARY"},{"secondary","SECONDARY"},{"tertiary","TERTIARY"}}) {
            Map<String, Object> h = (Map<String, Object>) d.get(tier[0]);
            if (h == null) continue;
            HospitalRecommendation rec = new HospitalRecommendation();
            rec.setReportId(rid);
            rec.setPriority(tier[1]);
            rec.setHospitalName((String) h.getOrDefault("name", ""));
            rec.setSpecialization((String) h.getOrDefault("specialization", ""));
            rec.setBedAvailability(toInt(h.get("bedAvailability")));
            rec.setDistance((String) h.getOrDefault("distance", ""));
            rec.setTravelTime((String) h.getOrDefault("travelTime", ""));
            rec.setContact((String) h.getOrDefault("contact", ""));
            hospitalRepo.save(rec);
        }
    }

    @SuppressWarnings("unchecked")
    private void saveAlerts(Long rid, Map<String, Object> d) {
        String code = (String) d.getOrDefault("alertCode", "RM-" + rid);
        List<Map<String, Object>> list = (List<Map<String, Object>>) d.get("alerts");
        if (list == null) return;
        for (Map<String, Object> a : list) {
            AlertLog log = new AlertLog();
            log.setReportId(rid);
            log.setTarget((String) a.getOrDefault("target", ""));
            log.setLevel((String) a.getOrDefault("level", "Medium"));
            log.setMessage((String) a.getOrDefault("message", ""));
            log.setChannel((String) a.getOrDefault("channel", "SMS"));
            log.setAlertCode(code);
            alertRepo.save(log);
        }
    }

    private void saveDecision(Long rid, Map<String, Object> d) {
        DecisionSupport ds = new DecisionSupport();
        ds.setReportId(rid);
        ds.setEvacuationPlan((String) d.getOrDefault("evacuationPlan", ""));
        ds.setTrafficDiversion((String) d.getOrDefault("trafficDiversion", ""));
        ds.setResourceDeployment((String) d.getOrDefault("resourceDeployment", ""));
        ds.setCommunicationPlan((String) d.getOrDefault("communicationPlan", ""));
        ds.setEstimatedResponseTime((String) d.getOrDefault("estimatedResponseTime", ""));
        ds.setCommandCenter((String) d.getOrDefault("commandCenter", ""));
        ds.setImmediateActions(toJson(d.get("immediateActions")));
        ds.setSafetyMeasures(toJson(d.get("safetyMeasures")));
        decisionRepo.save(ds);
    }

    private void saveAnalytics(Long rid, Map<String, Object> d) {
        AnalyticsSummary a = new AnalyticsSummary();
        a.setReportId(rid);
        a.setIncidentPattern((String) d.getOrDefault("incidentPattern", ""));
        Object si = d.get("similarIncidents24h");
        if (si instanceof Number n) a.setSimilarIncidents24h(n.intValue());
        a.setRiskTrend((String) d.getOrDefault("riskTrend", ""));
        a.setHotspotZone((String) d.getOrDefault("hotspotZone", ""));
        a.setAvgResponseTime((String) d.getOrDefault("avgResponseTime", ""));
        a.setResolutionRate((String) d.getOrDefault("resolutionRate", ""));
        a.setRecommendations(toJson(d.get("recommendations")));
        a.setCategoryDistribution(toJson(d.get("categoryDistribution")));
        analyticsRepo.save(a);
    }

    private Integer toInt(Object v) {
        if (v instanceof Number n) return n.intValue();
        return 0;
    }

    private String toJson(Object o) {
        try { return objectMapper.writeValueAsString(o); }
        catch (Exception e) { return "[]"; }
    }
}
