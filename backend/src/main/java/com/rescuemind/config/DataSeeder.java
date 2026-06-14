package com.rescuemind.config;

import com.rescuemind.entity.*;
import com.rescuemind.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDateTime;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedData(
            EmergencyReportRepository reportRepo,
            AlertLogRepository alertRepo,
            ResourceAllocationRepository resourceRepo) {
        return args -> {
            if (reportRepo.count() > 0) return;

            // Seed 1: Fire
            EmergencyReport r1 = new EmergencyReport();
            r1.setMessage("Building fire reported at Ameerpet metro station area, smoke visible from 3rd floor");
            r1.setLocation("Ameerpet, Hyderabad");
            r1.setCategory("Fire");
            r1.setRiskLevel("High");
            r1.setPriority("P2");
            r1.setConfidenceScore(91.0);
            r1.setStatus("RESOLVED");
            r1.setAiSummary("Commercial building fire with visible smoke. Multi-unit fire response dispatched.");
            reportRepo.save(r1);

            // Seed 2: Accident
            EmergencyReport r2 = new EmergencyReport();
            r2.setMessage("Road accident on NH-44 near Shamirpet toll, 3 vehicles involved, multiple injured");
            r2.setLocation("NH-44, Shamirpet, Hyderabad");
            r2.setCategory("Road Accident");
            r2.setRiskLevel("Critical");
            r2.setPriority("P1");
            r2.setConfidenceScore(95.0);
            r2.setStatus("ACTIVE");
            r2.setAiSummary("Multi-vehicle collision blocking highway. Ambulances and police dispatched.");
            reportRepo.save(r2);

            // Seed 3: Medical
            EmergencyReport r3 = new EmergencyReport();
            r3.setMessage("Cardiac arrest at LB Nagar market, bystander performing CPR");
            r3.setLocation("LB Nagar, Hyderabad");
            r3.setCategory("Medical Emergency");
            r3.setRiskLevel("Critical");
            r3.setPriority("P1");
            r3.setConfidenceScore(97.0);
            r3.setStatus("RESOLVED");
            r3.setAiSummary("Cardiac arrest with bystander first aid in progress. Emergency ambulance dispatched.");
            reportRepo.save(r3);

            // Seed 4: Flood
            EmergencyReport r4 = new EmergencyReport();
            r4.setMessage("Flash flooding in Kukatpally colony, water level rising, families stranded on rooftops");
            r4.setLocation("Kukatpally, Hyderabad");
            r4.setCategory("Flood");
            r4.setRiskLevel("High");
            r4.setPriority("P2");
            r4.setConfidenceScore(88.0);
            r4.setStatus("ACTIVE");
            r4.setAiSummary("Flood with stranded residents. Boat rescue teams and NDRF deployed.");
            reportRepo.save(r4);

            // Seed 5: Chemical
            EmergencyReport r5 = new EmergencyReport();
            r5.setMessage("Chemical smell from Patancheru industrial area spreading to residential zones");
            r5.setLocation("Patancheru, Hyderabad");
            r5.setCategory("Chemical Leak");
            r5.setRiskLevel("High");
            r5.setPriority("P1");
            r5.setConfidenceScore(84.0);
            r5.setStatus("RESOLVED");
            r5.setAiSummary("Probable ammonia leak from industrial plant. Evacuation advisory issued for 500m radius.");
            reportRepo.save(r5);

            // Seed alerts
            AlertLog a1 = new AlertLog();
            a1.setReportId(r2.getId());
            a1.setTarget("Fire Department");
            a1.setLevel("Critical");
            a1.setMessage("Structural fire at Industrial Area — Deploy 3 units immediately");
            a1.setChannel("Radio");
            a1.setAlertCode("RM-2024-0001");
            alertRepo.save(a1);

            AlertLog a2 = new AlertLog();
            a2.setReportId(r2.getId());
            a2.setTarget("Police Control Room");
            a2.setLevel("High");
            a2.setMessage("Major accident on NH-44 — Traffic diversion required immediately");
            a2.setChannel("Radio");
            a2.setAlertCode("RM-2024-0002");
            alertRepo.save(a2);

            AlertLog a3 = new AlertLog();
            a3.setReportId(r4.getId());
            a3.setTarget("GHMC Disaster Cell");
            a3.setLevel("Medium");
            a3.setMessage("Flood risk elevated in Kukatpally — Prepare rescue boats");
            a3.setChannel("SMS");
            a3.setAlertCode("RM-2024-0003");
            alertRepo.save(a3);

            // Seed resources
            ResourceAllocation res1 = new ResourceAllocation();
            res1.setReportId(r1.getId());
            res1.setAmbulances(2);
            res1.setFireTrucks(3);
            res1.setPoliceUnits(4);
            res1.setMedicalTeams(2);
            res1.setRescueTeams(1);
            res1.setHelicopters(0);
            res1.setTotalPersonnel(32);
            res1.setEstimatedCost("$45,000");
            res1.setDeploymentTime("6-8 minutes");
            res1.setRationale("High-rise fire requires heavy fire suppression and medical standby.");
            resourceRepo.save(res1);

            System.out.println("✅ RescueMind AI — Sample data seeded successfully");
        };
    }
}
