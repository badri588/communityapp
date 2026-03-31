package com.example.module.controller;

 
 
import com.example.module.dto.SystemHealthResponse;
import com.example.module.service.SystemHealthService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/system-health")
@CrossOrigin(origins = "*")
public class SystemHealthController {

    private final SystemHealthService service;

    public SystemHealthController(SystemHealthService service) {
        this.service = service;
    }

    @GetMapping("/dashboard")
    public SystemHealthResponse getDashboard() {
        return service.getDashboard();
    }
}
