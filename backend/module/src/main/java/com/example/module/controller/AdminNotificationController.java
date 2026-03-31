package com.example.module.controller;

 
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.module.entity.AdminNotification;
import com.example.module.service.AdminNotificationService;

@RestController
@RequestMapping("/api/admin/notifications")
@CrossOrigin(origins = "*")
public class AdminNotificationController {

    private final AdminNotificationService service;

    public AdminNotificationController(AdminNotificationService service) {
        this.service = service;
    }

    @GetMapping
    public List<AdminNotification> getNotifications() {
        return service.getAllNotifications();
    }

    @GetMapping("/unread")
    public List<AdminNotification> getUnreadNotifications() {
        return service.getUnreadNotifications();
    }

    @PostMapping
    public AdminNotification createNotification(@RequestBody AdminNotification notification) {
        return service.createNotification(notification);
    }

    @PutMapping("/{id}/read")
    public AdminNotification markAsRead(@PathVariable Long id) {
        return service.markAsRead(id);
    }

    @PutMapping("/{id}/unread")
    public AdminNotification markAsUnread(@PathVariable Long id) {
        return service.markAsUnread(id);
    }

    @DeleteMapping("/{id}")
    public String deleteNotification(@PathVariable Long id) {
        service.deleteNotification(id);
        return "Notification deleted successfully";
    }
}