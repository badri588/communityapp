package com.example.module.service;

 
import com.example.module.entity.AdminNotification;
import com.example.module.repository.AdminNotificationRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificationService {

    private final AdminNotificationRepository repository;

    public NotificationService(AdminNotificationRepository repository) {
        this.repository = repository;
    }

    public void notifyAdmin(String message, String type) {
        createNotification(message, type, null);
    }

    public void createNotification(String message, String type, Long requestId) {
        AdminNotification notification = new AdminNotification();
        notification.setMessage(message);
        notification.setType(type);
        notification.setIsRead(false);
        notification.setCreatedAt(LocalDateTime.now());
        notification.setRequestId(requestId);
        repository.save(notification);
    }

    public List<AdminNotification> getAll() {
        return repository.findAllByOrderByCreatedAtDesc();
    }
}
