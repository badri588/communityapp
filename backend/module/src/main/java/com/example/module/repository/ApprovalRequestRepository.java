package com.example.module.repository;

 
import com.example.module.entity.ApprovalRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ApprovalRequestRepository extends JpaRepository<ApprovalRequest, Long> {
    List<ApprovalRequest> findByRequestedByOrderByCreatedAtDesc(String requestedBy);
    List<ApprovalRequest> findAllByOrderByCreatedAtDesc();
}
