package com.example.module.repository;

 
import com.example.module.entity.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {

    List<AuditLog> findTop50ByOrderByCreatedAtDesc();

    long countByLevelIgnoreCaseAndCreatedAtAfter(String level, java.time.LocalDateTime createdAt);

    long countByCreatedAtAfter(java.time.LocalDateTime createdAt);
}

