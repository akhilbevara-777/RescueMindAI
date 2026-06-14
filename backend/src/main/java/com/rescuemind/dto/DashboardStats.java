package com.rescuemind.dto;

import java.util.Map;

public class DashboardStats {
    private Long totalReports;
    private Long activeIncidents;
    private Long criticalCount;
    private Long highCount;
    private Long mediumCount;
    private Long lowCount;
    private Long totalAlerts;
    private Double avgResponseTime;
    private String resolutionRate;
    private Map<String, Long> categoryDistribution;
    private Map<String, Long> riskDistribution;

    public Long getTotalReports() { return totalReports; }
    public void setTotalReports(Long totalReports) { this.totalReports = totalReports; }
    public Long getActiveIncidents() { return activeIncidents; }
    public void setActiveIncidents(Long activeIncidents) { this.activeIncidents = activeIncidents; }
    public Long getCriticalCount() { return criticalCount; }
    public void setCriticalCount(Long criticalCount) { this.criticalCount = criticalCount; }
    public Long getHighCount() { return highCount; }
    public void setHighCount(Long highCount) { this.highCount = highCount; }
    public Long getMediumCount() { return mediumCount; }
    public void setMediumCount(Long mediumCount) { this.mediumCount = mediumCount; }
    public Long getLowCount() { return lowCount; }
    public void setLowCount(Long lowCount) { this.lowCount = lowCount; }
    public Long getTotalAlerts() { return totalAlerts; }
    public void setTotalAlerts(Long totalAlerts) { this.totalAlerts = totalAlerts; }
    public Double getAvgResponseTime() { return avgResponseTime; }
    public void setAvgResponseTime(Double avgResponseTime) { this.avgResponseTime = avgResponseTime; }
    public String getResolutionRate() { return resolutionRate; }
    public void setResolutionRate(String resolutionRate) { this.resolutionRate = resolutionRate; }
    public Map<String, Long> getCategoryDistribution() { return categoryDistribution; }
    public void setCategoryDistribution(Map<String, Long> categoryDistribution) { this.categoryDistribution = categoryDistribution; }
    public Map<String, Long> getRiskDistribution() { return riskDistribution; }
    public void setRiskDistribution(Map<String, Long> riskDistribution) { this.riskDistribution = riskDistribution; }
}
