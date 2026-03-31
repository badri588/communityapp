package com.example.module.controller;


import com.example.module.entity.AdminNotification;
import com.example.module.service.NotificationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "*")
public class NotificationController {

    private final NotificationService service;

    public NotificationController(NotificationService service) {
        this.service = service;
    }

    @GetMapping
    public List<AdminNotification> getNotifications() {
        return service.getAll();
    }
}
