package com.rescuemind.dto;

public class EmergencyAnalysisResponse {
    private String category;
    private String riskLevel;
    private String priority;
    private Double confidence;
    private String affectedArea;
    private String estimatedVictims;
    private String summary;

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getRiskLevel() { return riskLevel; }
    public void setRiskLevel(String riskLevel) { this.riskLevel = riskLevel; }
    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }
    public Double getConfidence() { return confidence; }
    public void setConfidence(Double confidence) { this.confidence = confidence; }
    public String getAffectedArea() { return affectedArea; }
    public void setAffectedArea(String affectedArea) { this.affectedArea = affectedArea; }
    public String getEstimatedVictims() { return estimatedVictims; }
    public void setEstimatedVictims(String estimatedVictims) { this.estimatedVictims = estimatedVictims; }
    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
}
