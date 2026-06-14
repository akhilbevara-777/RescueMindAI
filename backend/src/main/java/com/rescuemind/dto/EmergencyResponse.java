package com.rescuemind.dto;

import java.util.Map;

public class EmergencyResponse {
    private Long reportId;
    private Map<String, Object> analysis;
    private Map<String, Object> resources;
    private Map<String, Object> prediction;
    private Map<String, Object> hospitals;
    private Map<String, Object> alerts;
    private Map<String, Object> decision;
    private Map<String, Object> analytics;
    private String status;
    private String processedAt;

    public Long getReportId() { return reportId; }
    public void setReportId(Long reportId) { this.reportId = reportId; }
    public Map<String, Object> getAnalysis() { return analysis; }
    public void setAnalysis(Map<String, Object> analysis) { this.analysis = analysis; }
    public Map<String, Object> getResources() { return resources; }
    public void setResources(Map<String, Object> resources) { this.resources = resources; }
    public Map<String, Object> getPrediction() { return prediction; }
    public void setPrediction(Map<String, Object> prediction) { this.prediction = prediction; }
    public Map<String, Object> getHospitals() { return hospitals; }
    public void setHospitals(Map<String, Object> hospitals) { this.hospitals = hospitals; }
    public Map<String, Object> getAlerts() { return alerts; }
    public void setAlerts(Map<String, Object> alerts) { this.alerts = alerts; }
    public Map<String, Object> getDecision() { return decision; }
    public void setDecision(Map<String, Object> decision) { this.decision = decision; }
    public Map<String, Object> getAnalytics() { return analytics; }
    public void setAnalytics(Map<String, Object> analytics) { this.analytics = analytics; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getProcessedAt() { return processedAt; }
    public void setProcessedAt(String processedAt) { this.processedAt = processedAt; }
}
