package com.rescuemind.repository;

import com.rescuemind.entity.DecisionSupport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface DecisionSupportRepository extends JpaRepository<DecisionSupport, Long> {
    Optional<DecisionSupport> findByReportId(Long reportId);
}
