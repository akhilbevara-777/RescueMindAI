package com.rescuemind.repository;

import com.rescuemind.entity.AlertLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AlertLogRepository extends JpaRepository<AlertLog, Long> {
    List<AlertLog> findByReportIdOrderBySentAtDesc(Long reportId);
    List<AlertLog> findByLevelOrderBySentAtDesc(String level);
    List<AlertLog> findTop20ByOrderBySentAtDesc();
}
