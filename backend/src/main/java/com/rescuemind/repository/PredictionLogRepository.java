package com.rescuemind.repository;

import com.rescuemind.entity.PredictionLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PredictionLogRepository extends JpaRepository<PredictionLog, Long> {
    List<PredictionLog> findTop5ByOrderByCreatedAtDesc();
}
