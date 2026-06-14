package com.rescuemind.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "analytics_summaries")
public class AnalyticsSummary {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long reportId;
    private String incidentPattern;
    private Integer similarIncidents24h;
    private String riskTrend;
    private String hotspotZone;

    @Column(columnDefinition = "TEXT")
    private String recommendations;

    @Column(columnDefinition = "TEXT")
    private String categoryDistribution;

    private String avgResponseTime;
    private String resolutionRate;
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() { this.createdAt = LocalDateTime.now(); }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getReportId() { return reportId; }
    public void setReportId(Long reportId) { this.reportId = reportId; }
    public String getIncidentPattern() { return incidentPattern; }
    public void setIncidentPattern(String incidentPattern) { this.incidentPattern = incidentPattern; }
    public Integer getSimilarIncidents24h() { return similarIncidents24h; }
    public void setSimilarIncidents24h(Integer similarIncidents24h) { this.similarIncidents24h = similarIncidents24h; }
    public String getRiskTrend() { return riskTrend; }
    public void setRiskTrend(String riskTrend) { this.riskTrend = riskTrend; }
    public String getHotspotZone() { return hotspotZone; }
    public void setHotspotZone(String hotspotZone) { this.hotspotZone = hotspotZone; }
    public String getRecommendations() { return recommendations; }
    public void setRecommendations(String recommendations) { this.recommendations = recommendations; }
    public String getCategoryDistribution() { return categoryDistribution; }
    public void setCategoryDistribution(String categoryDistribution) { this.categoryDistribution = categoryDistribution; }
    public String getAvgResponseTime() { return avgResponseTime; }
    public void setAvgResponseTime(String avgResponseTime) { this.avgResponseTime = avgResponseTime; }
    public String getResolutionRate() { return resolutionRate; }
    public void setResolutionRate(String resolutionRate) { this.resolutionRate = resolutionRate; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
