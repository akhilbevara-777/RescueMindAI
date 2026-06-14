package com.rescuemind.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "resource_allocations")
public class ResourceAllocation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long reportId;
    private Integer ambulances;
    private Integer fireTrucks;
    private Integer policeUnits;
    private Integer medicalTeams;
    private Integer rescueTeams;
    private Integer helicopters;
    private Integer totalPersonnel;
    private String estimatedCost;
    private String deploymentTime;

    @Column(columnDefinition = "TEXT")
    private String rationale;

    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() { this.createdAt = LocalDateTime.now(); }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getReportId() { return reportId; }
    public void setReportId(Long reportId) { this.reportId = reportId; }
    public Integer getAmbulances() { return ambulances; }
    public void setAmbulances(Integer ambulances) { this.ambulances = ambulances; }
    public Integer getFireTrucks() { return fireTrucks; }
    public void setFireTrucks(Integer fireTrucks) { this.fireTrucks = fireTrucks; }
    public Integer getPoliceUnits() { return policeUnits; }
    public void setPoliceUnits(Integer policeUnits) { this.policeUnits = policeUnits; }
    public Integer getMedicalTeams() { return medicalTeams; }
    public void setMedicalTeams(Integer medicalTeams) { this.medicalTeams = medicalTeams; }
    public Integer getRescueTeams() { return rescueTeams; }
    public void setRescueTeams(Integer rescueTeams) { this.rescueTeams = rescueTeams; }
    public Integer getHelicopters() { return helicopters; }
    public void setHelicopters(Integer helicopters) { this.helicopters = helicopters; }
    public Integer getTotalPersonnel() { return totalPersonnel; }
    public void setTotalPersonnel(Integer totalPersonnel) { this.totalPersonnel = totalPersonnel; }
    public String getEstimatedCost() { return estimatedCost; }
    public void setEstimatedCost(String estimatedCost) { this.estimatedCost = estimatedCost; }
    public String getDeploymentTime() { return deploymentTime; }
    public void setDeploymentTime(String deploymentTime) { this.deploymentTime = deploymentTime; }
    public String getRationale() { return rationale; }
    public void setRationale(String rationale) { this.rationale = rationale; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
