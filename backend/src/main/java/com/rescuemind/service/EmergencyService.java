package com.rescuemind.service;

import com.rescuemind.dto.DashboardStats;
import com.rescuemind.entity.EmergencyReport;
import com.rescuemind.repository.*;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class EmergencyService {

    private final EmergencyReportRepository reportRepo;
    private final AlertLogRepository alertRepo;
    private final ResourceAllocationRepository resourceRepo;
    private final HospitalRecommendationRepository hospitalRepo;
    private final PredictionLogRepository predictionRepo;
    private final AnalyticsSummaryRepository analyticsRepo;

    public EmergencyService(
            EmergencyReportRepository reportRepo,
            AlertLogRepository alertRepo,
            ResourceAllocationRepository resourceRepo,
            HospitalRecommendationRepository hospitalRepo,
            PredictionLogRepository predictionRepo,
            AnalyticsSummaryRepository analyticsRepo) {
        this.reportRepo = reportRepo;
        this.alertRepo = alertRepo;
        this.resourceRepo = resourceRepo;
        this.hospitalRepo = hospitalRepo;
        this.predictionRepo = predictionRepo;
        this.analyticsRepo = analyticsRepo;
    }

    public DashboardStats buildDashboardStats() {
        DashboardStats stats = new DashboardStats();
        stats.setTotalReports(reportRepo.count());
        stats.setActiveIncidents(reportRepo.countActiveReports());
        stats.setTotalAlerts(alertRepo.count());
        stats.setAvgResponseTime(8.4);
        stats.setResolutionRate("87%");

        Map<String, Long> riskDist = new LinkedHashMap<>();
        reportRepo.countByRiskLevel().forEach(row -> riskDist.put((String) row[0], (Long) row[1]));
        stats.setRiskDistribution(riskDist);
        stats.setCriticalCount(riskDist.getOrDefault("Critical", 0L));
        stats.setHighCount(riskDist.getOrDefault("High", 0L));
        stats.setMediumCount(riskDist.getOrDefault("Medium", 0L));
        stats.setLowCount(riskDist.getOrDefault("Low", 0L));

        Map<String, Long> catDist = new LinkedHashMap<>();
        reportRepo.countByCategory().forEach(row -> catDist.put((String) row[0], (Long) row[1]));
        stats.setCategoryDistribution(catDist);

        return stats;
    }

    public Optional<EmergencyReport> updateStatus(Long id, String status) {
        return reportRepo.findById(id).map(r -> {
            r.setStatus(status);
            return reportRepo.save(r);
        });
    }
}
