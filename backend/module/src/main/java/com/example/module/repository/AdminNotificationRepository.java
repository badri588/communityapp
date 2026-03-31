package com.example.module.repository;

 
 
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.module.entity.AdminNotification;

public interface AdminNotificationRepository extends JpaRepository<AdminNotification, Long> {

    List<AdminNotification> findAllByOrderByCreatedAtDesc();

    List<AdminNotification> findByIsReadFalseOrderByCreatedAtDesc();
}
