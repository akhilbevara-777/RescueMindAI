package com.rescuemind.repository;

import com.rescuemind.entity.EmergencyReport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EmergencyReportRepository extends JpaRepository<EmergencyReport, Long> {
    List<EmergencyReport> findByStatusOrderByTimestampDesc(String status);
    List<EmergencyReport> findByRiskLevelOrderByTimestampDesc(String riskLevel);
    List<EmergencyReport> findTop10ByOrderByTimestampDesc();

    @Query("SELECT e.category, COUNT(e) FROM EmergencyReport e GROUP BY e.category")
    List<Object[]> countByCategory();

    @Query("SELECT e.riskLevel, COUNT(e) FROM EmergencyReport e GROUP BY e.riskLevel")
    List<Object[]> countByRiskLevel();

    @Query("SELECT COUNT(e) FROM EmergencyReport e WHERE e.status = 'ACTIVE'")
    Long countActiveReports();
}
