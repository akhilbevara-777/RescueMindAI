package com.rescuemind.repository;

import com.rescuemind.entity.HospitalRecommendation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HospitalRecommendationRepository extends JpaRepository<HospitalRecommendation, Long> {
    List<HospitalRecommendation> findByReportIdOrderByPriority(Long reportId);
}
