package com.rescuemind.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "decision_support")
public class DecisionSupport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long reportId;

    @Column(columnDefinition = "TEXT")
    private String immediateActions;

    @Column(columnDefinition = "TEXT")
    private String evacuationPlan;

    @Column(columnDefinition = "TEXT")
    private String trafficDiversion;

    @Column(columnDefinition = "TEXT")
    private String safetyMeasures;

    @Column(columnDefinition = "TEXT")
    private String resourceDeployment;

    @Column(columnDefinition = "TEXT")
    private String communicationPlan;

    private String estimatedResponseTime;
    private String commandCenter;
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() { this.createdAt = LocalDateTime.now(); }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getReportId() { return reportId; }
    public void setReportId(Long reportId) { this.reportId = reportId; }
    public String getImmediateActions() { return immediateActions; }
    public void setImmediateActions(String immediateActions) { this.immediateActions = immediateActions; }
    public String getEvacuationPlan() { return evacuationPlan; }
    public void setEvacuationPlan(String evacuationPlan) { this.evacuationPlan = evacuationPlan; }
    public String getTrafficDiversion() { return trafficDiversion; }
    public void setTrafficDiversion(String trafficDiversion) { this.trafficDiversion = trafficDiversion; }
    public String getSafetyMeasures() { return safetyMeasures; }
    public void setSafetyMeasures(String safetyMeasures) { this.safetyMeasures = safetyMeasures; }
    public String getResourceDeployment() { return resourceDeployment; }
    public void setResourceDeployment(String resourceDeployment) { this.resourceDeployment = resourceDeployment; }
    public String getCommunicationPlan() { return communicationPlan; }
    public void setCommunicationPlan(String communicationPlan) { this.communicationPlan = communicationPlan; }
    public String getEstimatedResponseTime() { return estimatedResponseTime; }
    public void setEstimatedResponseTime(String estimatedResponseTime) { this.estimatedResponseTime = estimatedResponseTime; }
    public String getCommandCenter() { return commandCenter; }
    public void setCommandCenter(String commandCenter) { this.commandCenter = commandCenter; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
