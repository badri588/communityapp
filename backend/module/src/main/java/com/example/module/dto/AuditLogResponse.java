package com.example.module.dto;

 
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AuditLogResponse {
    private long eventsToday;
    private long suspiciousCount;
    private long dataChangesThisWeek;
    private double logIntegrity;
    private List<AuditLogItem> logs;

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    public static class AuditLogItem {
        private Long id;
        private String message;
        private String level;
        private String createdAt;
    }
}
