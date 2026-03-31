package com.example.module.service;

 
 
import com.example.module.dto.AuditLogResponse;
import com.example.module.entity.AuditLog;
import com.example.module.repository.AuditLogRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class AuditLogService {

    private final AuditLogRepository repository;

    public AuditLogService(AuditLogRepository repository) {
        this.repository = repository;
    }

    public void log(String message, String level) {
        AuditLog log = new AuditLog();
        log.setMessage(message);
        log.setLevel(level.toUpperCase());
        log.setCreatedAt(LocalDateTime.now());
        repository.save(log);
    }

    public List<AuditLog> getLatestLogs() {
        return repository.findTop50ByOrderByCreatedAtDesc();
    }

    public AuditLogResponse getAuditDashboard() {
        LocalDateTime startOfToday = LocalDate.now().atStartOfDay();
        LocalDateTime startOfWeek = LocalDate.now().minusDays(7).atStartOfDay();

        long eventsToday = repository.countByCreatedAtAfter(startOfToday);
        long suspiciousCount = repository.countByLevelIgnoreCaseAndCreatedAtAfter("WARNING", startOfToday)
                + repository.countByLevelIgnoreCaseAndCreatedAtAfter("ERROR", startOfToday);
        long dataChangesThisWeek = repository.countByCreatedAtAfter(startOfWeek);

        double logIntegrity = 99.8;

        List<AuditLogResponse.AuditLogItem> items = repository.findTop50ByOrderByCreatedAtDesc()
                .stream()
                .map(log -> new AuditLogResponse.AuditLogItem(
                        log.getId(),
                        log.getMessage(),
                        log.getLevel(),
                        log.getCreatedAt() != null ? log.getCreatedAt().toString() : ""
                ))
                .toList();

        return new AuditLogResponse(
                eventsToday,
                suspiciousCount,
                dataChangesThisWeek,
                logIntegrity,
                items
        );
    }
}
