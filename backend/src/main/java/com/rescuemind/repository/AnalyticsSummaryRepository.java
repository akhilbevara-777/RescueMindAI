package com.rescuemind.repository;

import com.rescuemind.entity.AnalyticsSummary;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AnalyticsSummaryRepository extends JpaRepository<AnalyticsSummary, Long> {
    Optional<AnalyticsSummary> findByReportId(Long reportId);
}
