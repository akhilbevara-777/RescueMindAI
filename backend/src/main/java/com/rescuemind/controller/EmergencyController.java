package com.rescuemind.controller;

import com.rescuemind.dto.*;
import com.rescuemind.entity.*;
import com.rescuemind.repository.*;
import com.rescuemind.service.AgentOrchestrationService;
import com.rescuemind.service.EmergencyService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class EmergencyController {

    private final AgentOrchestrationService orchestrationService;
    private final EmergencyService emergencyService;
    private final EmergencyReportRepository reportRepo;
    private final AlertLogRepository alertRepo;
    private final HospitalRecommendationRepository hospitalRepo;
    private final ResourceAllocationRepository resourceRepo;
    private final PredictionLogRepository predictionRepo;
    private final AnalyticsSummaryRepository analyticsRepo;
    private final DecisionSupportRepository decisionRepo;

    public EmergencyController(
            AgentOrchestrationService orchestrationService,
            EmergencyService emergencyService,
            EmergencyReportRepository reportRepo,
            AlertLogRepository alertRepo,
            HospitalRecommendationRepository hospitalRepo,
            ResourceAllocationRepository resourceRepo,
            PredictionLogRepository predictionRepo,
            AnalyticsSummaryRepository analyticsRepo,
            DecisionSupportRepository decisionRepo) {
        this.orchestrationService = orchestrationService;
        this.emergencyService     = emergencyService;
        this.reportRepo           = reportRepo;
        this.alertRepo            = alertRepo;
        this.hospitalRepo         = hospitalRepo;
        this.resourceRepo         = resourceRepo;
        this.predictionRepo       = predictionRepo;
        this.analyticsRepo        = analyticsRepo;
        this.decisionRepo         = decisionRepo;
    }

    /** POST /api/emergency/analyze — runs all 7 AI agents */
    @PostMapping("/emergency/analyze")
    public ResponseEntity<?> analyzeEmergency(@RequestBody EmergencyRequest request) {
        try {
            EmergencyResponse response = orchestrationService.processEmergency(request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                .body(Map.of("error", e.getMessage()));
        }
    }

    /** GET /api/dashboard */
    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStats> getDashboard() {
        return ResponseEntity.ok(emergencyService.buildDashboardStats());
    }

    /** GET /api/history */
    @GetMapping("/history")
    public ResponseEntity<List<EmergencyReport>> getHistory() {
        return ResponseEntity.ok(reportRepo.findTop10ByOrderByTimestampDesc());
    }

    /** GET /api/predictions */
    @GetMapping("/predictions")
    public ResponseEntity<List<PredictionLog>> getPredictions() {
        return ResponseEntity.ok(predictionRepo.findTop5ByOrderByCreatedAtDesc());
    }

    /** GET /api/resources */
    @GetMapping("/resources")
    public ResponseEntity<List<ResourceAllocation>> getResources() {
        return ResponseEntity.ok(resourceRepo.findAll());
    }

    /** GET /api/hospitals */
    @GetMapping("/hospitals")
    public ResponseEntity<List<HospitalRecommendation>> getHospitals() {
        return ResponseEntity.ok(hospitalRepo.findAll());
    }

    /** GET /api/alerts */
    @GetMapping("/alerts")
    public ResponseEntity<List<AlertLog>> getAlerts() {
        return ResponseEntity.ok(alertRepo.findTop20ByOrderBySentAtDesc());
    }

    /** GET /api/analytics */
    @GetMapping("/analytics")
    public ResponseEntity<List<AnalyticsSummary>> getAnalytics() {
        return ResponseEntity.ok(analyticsRepo.findAll());
    }

    /** GET /api/reports/{id} — full report detail with all related data */
    @GetMapping("/reports/{id}")
    public ResponseEntity<Map<String, Object>> getReport(@PathVariable Long id) {
        return reportRepo.findById(id).map(report -> {
            Map<String, Object> result = new LinkedHashMap<>();
            result.put("report",    report);
            result.put("hospitals", hospitalRepo.findByReportIdOrderByPriority(id));
            result.put("alerts",    alertRepo.findByReportIdOrderBySentAtDesc(id));
            resourceRepo.findByReportId(id).ifPresent(r -> result.put("resources", r));
            decisionRepo.findByReportId(id).ifPresent(d -> result.put("decision",  d));
            analyticsRepo.findByReportId(id).ifPresent(a -> result.put("analytics", a));
            return ResponseEntity.ok(result);
        }).orElse(ResponseEntity.notFound().build());
    }

    /** PATCH /api/reports/{id}/status?status=RESOLVED */
    @PatchMapping("/reports/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestParam String status) {
        return emergencyService.updateStatus(id, status)
            .map(r -> (ResponseEntity<?>) ResponseEntity.ok(r))
            .orElse(ResponseEntity.notFound().build());
    }
}
