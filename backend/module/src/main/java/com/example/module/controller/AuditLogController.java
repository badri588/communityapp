package com.example.module.controller;

 
 
import com.example.module.dto.AuditLogResponse;
import com.example.module.entity.AuditLog;
import com.example.module.service.AuditLogService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/audit-logs")
@CrossOrigin(origins = "*")
public class AuditLogController {

    private final AuditLogService service;

    public AuditLogController(AuditLogService service) {
        this.service = service;
    }

    @GetMapping
    public List<AuditLog> getLogs() {
        return service.getLatestLogs();
    }

    @GetMapping("/dashboard")
    public AuditLogResponse getDashboard() {
        return service.getAuditDashboard();
    }
}
