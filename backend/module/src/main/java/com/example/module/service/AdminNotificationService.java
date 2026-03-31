package com.example.module.service;

 
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.module.entity.AdminNotification;
import com.example.module.repository.AdminNotificationRepository;

@Service
public class AdminNotificationService {

    private final AdminNotificationRepository repository;

    public AdminNotificationService(AdminNotificationRepository repository) {
        this.repository = repository;
    }

    public List<AdminNotification> getAllNotifications() {
        return repository.findAllByOrderByCreatedAtDesc();
    }

    public List<AdminNotification> getUnreadNotifications() {
        return repository.findByIsReadFalseOrderByCreatedAtDesc();
    }

    public AdminNotification createNotification(AdminNotification notification) {
        return repository.save(notification);
    }

    public AdminNotification markAsRead(Long id) {
        AdminNotification notification = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found with id: " + id));

        notification.setIsRead(true);
        return repository.save(notification);
    }

    public AdminNotification markAsUnread(Long id) {
        AdminNotification notification = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found with id: " + id));

        notification.setIsRead(false);
        return repository.save(notification);
    }

    public void deleteNotification(Long id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Notification not found with id: " + id);
        }
        repository.deleteById(id);
    }
}
