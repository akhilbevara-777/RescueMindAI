package com.rescuemind.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "prediction_logs")
public class PredictionLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long reportId;
    private String currentStatus;
    private String forecast24h;
    private String forecast72h;
    private String spreadRisk;
    private String casualtyRisk;
    private String economicImpact;
    private String peakLoadTime;
    private Integer confidenceScore;

    @Column(columnDefinition = "TEXT")
    private String keyFactors;

    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() { this.createdAt = LocalDateTime.now(); }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getReportId() { return reportId; }
    public void setReportId(Long reportId) { this.reportId = reportId; }
    public String getCurrentStatus() { return currentStatus; }
    public void setCurrentStatus(String currentStatus) { this.currentStatus = currentStatus; }
    public String getForecast24h() { return forecast24h; }
    public void setForecast24h(String forecast24h) { this.forecast24h = forecast24h; }
    public String getForecast72h() { return forecast72h; }
    public void setForecast72h(String forecast72h) { this.forecast72h = forecast72h; }
    public String getSpreadRisk() { return spreadRisk; }
    public void setSpreadRisk(String spreadRisk) { this.spreadRisk = spreadRisk; }
    public String getCasualtyRisk() { return casualtyRisk; }
    public void setCasualtyRisk(String casualtyRisk) { this.casualtyRisk = casualtyRisk; }
    public String getEconomicImpact() { return economicImpact; }
    public void setEconomicImpact(String economicImpact) { this.economicImpact = economicImpact; }
    public String getPeakLoadTime() { return peakLoadTime; }
    public void setPeakLoadTime(String peakLoadTime) { this.peakLoadTime = peakLoadTime; }
    public Integer getConfidenceScore() { return confidenceScore; }
    public void setConfidenceScore(Integer confidenceScore) { this.confidenceScore = confidenceScore; }
    public String getKeyFactors() { return keyFactors; }
    public void setKeyFactors(String keyFactors) { this.keyFactors = keyFactors; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
