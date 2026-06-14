package com.rescuemind.repository;

import com.rescuemind.entity.ResourceAllocation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ResourceAllocationRepository extends JpaRepository<ResourceAllocation, Long> {
    Optional<ResourceAllocation> findByReportId(Long reportId);
}
